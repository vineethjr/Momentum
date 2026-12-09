from datetime import date, timedelta
from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from models.task import Task
from models.goal import Goal

dashboard = Blueprint("dashboard", __name__)


def _compute_streak(tasks_list):
    """Compute consecutive days (ending today or yesterday) with >=1 completed task."""
    completion_dates = set()
    for t in tasks_list:
        if t.completed and t.completed_at:
            completion_dates.add(t.completed_at.date())

    if not completion_dates:
        return 0

    today = date.today()
    cursor = today if today in completion_dates else today - timedelta(days=1)
    if cursor not in completion_dates:
        return 0

    streak = 0
    while cursor in completion_dates:
        streak += 1
        cursor -= timedelta(days=1)
    return streak


@dashboard.route("/stats", methods=["GET"])
@jwt_required()
def get_dashboard_stats():
    user_id = int(get_jwt_identity())
    tasks_list = Task.query.filter_by(user_id=user_id).all()
    goals_list = Goal.query.filter_by(user_id=user_id).all()

    total = len(tasks_list)
    completed = sum(1 for t in tasks_list if t.completed)
    in_progress = sum(1 for t in tasks_list if not t.completed and t.status == "progress")
    pending = total - completed
    total_focus_minutes = sum(t.focus_minutes or 0 for t in tasks_list)

    today_str = date.today().isoformat()
    overdue_tasks = [
        t for t in tasks_list
        if not t.completed and t.due_date and t.due_date < today_str
    ]
    due_today_tasks = [
        t for t in tasks_list
        if not t.completed and t.due_date == today_str
    ]

    streak_days = _compute_streak(tasks_list)
    completion_rate = round((completed / total) * 100) if total > 0 else 0

    # Momentum Score (0-100): weighted blend of completion rate, streak bonus, focus bonus, and overdue penalty
    streak_bonus = min(streak_days * 4, 20)
    focus_bonus = min(total_focus_minutes // 15, 15)
    overdue_penalty = min(len(overdue_tasks) * 5, 25)
    momentum_score = max(
        0,
        min(100, round(completion_rate * 0.65) + streak_bonus + focus_bonus - overdue_penalty),
    )

    notifications = []
    for t in overdue_tasks[:5]:
        notifications.append({
            "id": f"overdue-{t.id}",
            "type": "overdue",
            "title": f"Overdue: {t.title}",
            "subtitle": f"Was due {t.due_date}",
        })
    for t in due_today_tasks[:5]:
        notifications.append({
            "id": f"today-{t.id}",
            "type": "due_today",
            "title": f"Due today: {t.title}",
            "subtitle": f"{t.priority} priority • {t.category}",
        })
    if streak_days >= 2:
        notifications.append({
            "id": "streak",
            "type": "streak",
            "title": f"{streak_days}-day Momentum Streak!",
            "subtitle": "Keep completing tasks daily to grow your score.",
        })

    return jsonify({
        "total_tasks": total,
        "completed_tasks": completed,
        "in_progress_tasks": in_progress,
        "pending_tasks": pending,
        "completion_rate": completion_rate,
        "total_focus_minutes": total_focus_minutes,
        "streak_days": streak_days,
        "momentum_score": momentum_score,
        "overdue_count": len(overdue_tasks),
        "due_today_count": len(due_today_tasks),
        "total_goals": len(goals_list),
        "notifications": notifications,
    }), 200
