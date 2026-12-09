from datetime import datetime, timedelta, timezone, date
from flask import Blueprint, request, jsonify, Response
from flask_jwt_extended import jwt_required, get_jwt_identity

from database.db import db
from models.task import Task
from models.goal import Goal

tasks = Blueprint("tasks", __name__)

VALID_CATEGORIES = [
    "General",
    "Study",
    "Work",
    "Personal",
    "Fitness",
    "Finance",
    "Shopping",
    "Goals",
]
VALID_PRIORITIES = ["Low", "Medium", "High"]
VALID_STATUSES = ["todo", "progress", "completed"]
VALID_RECURRENCES = ["none", "daily", "weekdays", "weekly"]


def _parse_due_date(value):
    if not value:
        return None
    val = str(value).strip()
    if not val:
        return None
    try:
        datetime.strptime(val, "%Y-%m-%d")
        return val
    except ValueError:
        return False


def _next_due_date(current_due_date, recurrence):
    try:
        base = datetime.strptime(current_due_date, "%Y-%m-%d").date() if current_due_date else date.today()
    except ValueError:
        base = date.today()

    if recurrence == "daily":
        return (base + timedelta(days=1)).isoformat()
    if recurrence == "weekly":
        return (base + timedelta(days=7)).isoformat()
    if recurrence == "weekdays":
        nxt = base + timedelta(days=1)
        while nxt.weekday() >= 5:  # 5=Sat, 6=Sun
            nxt += timedelta(days=1)
        return nxt.isoformat()
    return None


def _sync_completion(task, data):
    """Keep task.status, task.completed, and task.completed_at synchronized."""
    was_completed = bool(task.completed)

    if "status" in data and data["status"] is not None:
        status = data["status"]
        if status not in VALID_STATUSES:
            return False, "Invalid status"
        task.status = status
        task.completed = status == "completed"
    elif "completed" in data and data["completed"] is not None:
        task.completed = bool(data["completed"])
        if task.completed:
            task.status = "completed"
        elif task.status == "completed":
            task.status = "todo"

    if task.completed and not was_completed:
        task.completed_at = datetime.now(timezone.utc)
    elif not task.completed:
        task.completed_at = None

    return True, None


@tasks.route("/", methods=["POST"])
@jwt_required()
def create_task():
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"message": "No input data provided"}), 400

    title = (data.get("title") or "").strip()
    if not title:
        return jsonify({"message": "Task title is required"}), 400

    category = data.get("category") or "General"
    if category not in VALID_CATEGORIES:
        return jsonify({"message": "Invalid category"}), 400

    priority = data.get("priority") or "Medium"
    if priority not in VALID_PRIORITIES:
        return jsonify({"message": "Invalid priority"}), 400

    status = data.get("status") or "todo"
    if status not in VALID_STATUSES:
        return jsonify({"message": "Invalid status"}), 400

    recurrence = data.get("recurrence") or "none"
    if recurrence not in VALID_RECURRENCES:
        return jsonify({"message": "Invalid recurrence"}), 400

    due_date = _parse_due_date(data.get("due_date"))
    if due_date is False:
        return jsonify({"message": "Invalid due_date format (expected YYYY-MM-DD)"}), 400

    user_id = int(get_jwt_identity())
    goal_id = data.get("goal_id")
    if goal_id is not None:
        goal = Goal.query.filter_by(id=goal_id, user_id=user_id).first()
        if not goal:
            return jsonify({"message": "Invalid goal_id"}), 400

    completed = bool(data.get("completed", False)) or status == "completed"
    if completed:
        status = "completed"

    task = Task(
        title=title,
        description=(data.get("description") or "").strip(),
        priority=priority,
        category=category,
        status=status,
        completed=completed,
        completed_at=datetime.now(timezone.utc) if completed else None,
        due_date=due_date,
        recurrence=recurrence,
        goal_id=goal_id,
        user_id=user_id,
    )
    if "subtasks" in data:
        task.set_subtasks(data.get("subtasks"))

    db.session.add(task)
    db.session.commit()

    return jsonify({
        "message": "Task created successfully",
        "task": task.to_dict(),
    }), 201


@tasks.route("/", methods=["GET"])
@jwt_required()
def get_tasks():
    user_id = int(get_jwt_identity())
    tasks_list = (
        Task.query.filter_by(user_id=user_id)
        .order_by(Task.id.desc())
        .all()
    )
    return jsonify([t.to_dict() for t in tasks_list]), 200


@tasks.route("/<int:id>", methods=["PUT"])
@jwt_required()
def update_task(id):
    user_id = int(get_jwt_identity())
    task = Task.query.filter_by(id=id, user_id=user_id).first()
    if not task:
        return jsonify({"message": "Task not found"}), 404

    data = request.get_json(silent=True)
    if not data:
        return jsonify({"message": "No input data provided"}), 400

    if "title" in data:
        title = (data.get("title") or "").strip()
        if not title:
            return jsonify({"message": "Task title cannot be empty"}), 400
        task.title = title

    if "description" in data:
        task.description = (data.get("description") or "").strip()

    if "category" in data and data["category"] is not None:
        if data["category"] not in VALID_CATEGORIES:
            return jsonify({"message": "Invalid category"}), 400
        task.category = data["category"]

    if "priority" in data and data["priority"] is not None:
        if data["priority"] not in VALID_PRIORITIES:
            return jsonify({"message": "Invalid priority"}), 400
        task.priority = data["priority"]

    if "recurrence" in data and data["recurrence"] is not None:
        if data["recurrence"] not in VALID_RECURRENCES:
            return jsonify({"message": "Invalid recurrence"}), 400
        task.recurrence = data["recurrence"]

    if "due_date" in data:
        due_date = _parse_due_date(data.get("due_date"))
        if due_date is False:
            return jsonify({"message": "Invalid due_date format (expected YYYY-MM-DD)"}), 400
        task.due_date = due_date

    if "subtasks" in data:
        task.set_subtasks(data.get("subtasks"))

    if "goal_id" in data:
        goal_id = data.get("goal_id")
        if goal_id is not None:
            goal = Goal.query.filter_by(id=goal_id, user_id=user_id).first()
            if not goal:
                return jsonify({"message": "Invalid goal_id"}), 400
        task.goal_id = goal_id

    was_completed = bool(task.completed)
    ok, err_msg = _sync_completion(task, data)
    if not ok:
        return jsonify({"message": err_msg}), 400

    spawned_task = None
    if task.completed and not was_completed and (task.recurrence or "none") != "none":
        next_date = _next_due_date(task.due_date, task.recurrence)
        spawned_task = Task(
            title=task.title,
            description=task.description,
            priority=task.priority,
            category=task.category,
            status="todo",
            completed=False,
            due_date=next_date,
            recurrence=task.recurrence,
            goal_id=task.goal_id,
            user_id=user_id,
            subtasks=task.subtasks,
        )
        db.session.add(spawned_task)

    db.session.commit()

    payload = {
        "message": "Task updated successfully",
        "task": task.to_dict(),
    }
    if spawned_task:
        payload["spawned_task"] = spawned_task.to_dict()
    return jsonify(payload), 200


@tasks.route("/<int:id>/focus", methods=["POST"])
@jwt_required()
def log_focus(id):
    user_id = int(get_jwt_identity())
    task = Task.query.filter_by(id=id, user_id=user_id).first()
    if not task:
        return jsonify({"message": "Task not found"}), 404

    data = request.get_json(silent=True) or {}
    minutes = data.get("minutes", 0)
    try:
        minutes = int(minutes)
    except (TypeError, ValueError):
        return jsonify({"message": "Minutes must be a positive integer"}), 400

    if minutes <= 0:
        return jsonify({"message": "Minutes must be greater than zero"}), 400

    task.focus_minutes = (task.focus_minutes or 0) + minutes
    db.session.commit()

    return jsonify({
        "message": f"Logged {minutes} focus minutes",
        "task": task.to_dict(),
    }), 200


@tasks.route("/<int:id>", methods=["DELETE"])
@jwt_required()
def delete_task(id):
    user_id = int(get_jwt_identity())
    task = Task.query.filter_by(id=id, user_id=user_id).first()
    if not task:
        return jsonify({"message": "Task not found"}), 404

    db.session.delete(task)
    db.session.commit()

    return jsonify({"message": "Task deleted successfully"}), 200


@tasks.route("/export/ics", methods=["GET"])
@jwt_required()
def export_ics():
    user_id = int(get_jwt_identity())
    tasks_list = Task.query.filter_by(user_id=user_id).all()

    lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Momentum//Task Calendar//EN",
        "CALSCALE:GREGORIAN",
    ]
    for t in tasks_list:
        if not t.due_date:
            continue
        dt_str = t.due_date.replace("-", "")
        summary = (t.title or "Task").replace("\n", " ").replace(",", "\\,")
        desc = (t.description or "").replace("\n", "\\n").replace(",", "\\,")
        lines.extend([
            "BEGIN:VEVENT",
            f"UID:momentum-task-{t.id}@momentum.app",
            f"DTSTART;VALUE=DATE:{dt_str}",
            f"DTEND;VALUE=DATE:{dt_str}",
            f"SUMMARY:{summary}",
            f"DESCRIPTION:[{t.priority}] {t.category} - {desc}",
            f"STATUS:{'COMPLETED' if t.completed else 'NEEDS-ACTION'}",
            "END:VEVENT",
        ])
    lines.append("END:VCALENDAR")

    return Response(
        "\r\n".join(lines),
        mimetype="text/calendar",
        headers={"Content-Disposition": "attachment; filename=momentum-tasks.ics"},
    )
