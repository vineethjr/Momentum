import json
from datetime import datetime, timezone
from database.db import db


class Task(db.Model):
    __tablename__ = "tasks"

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, default="")
    priority = db.Column(db.String(20), default="Medium")
    category = db.Column(db.String(50), default="General")
    completed = db.Column(db.Boolean, default=False)
    status = db.Column(db.String(20), default="todo")
    due_date = db.Column(db.String(20))
    created_at = db.Column(
        db.DateTime,
        default=lambda: datetime.now(timezone.utc)
    )
    completed_at = db.Column(db.DateTime, nullable=True)
    subtasks = db.Column(db.Text, default="[]")
    focus_minutes = db.Column(db.Integer, default=0)
    recurrence = db.Column(db.String(20), default="none")
    goal_id = db.Column(
        db.Integer,
        db.ForeignKey("goals.id"),
        nullable=True
    )
    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id"),
        nullable=False
    )

    def get_subtasks(self):
        try:
            parsed = json.loads(self.subtasks or "[]")
            return parsed if isinstance(parsed, list) else []
        except (ValueError, TypeError):
            return []

    def set_subtasks(self, subtasks_list):
        if isinstance(subtasks_list, list):
            self.subtasks = json.dumps(subtasks_list)
        else:
            self.subtasks = "[]"

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "description": self.description or "",
            "priority": self.priority or "Medium",
            "category": self.category or "General",
            "completed": bool(self.completed),
            "status": self.status or "todo",
            "due_date": self.due_date,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "completed_at": self.completed_at.isoformat() if self.completed_at else None,
            "subtasks": self.get_subtasks(),
            "focus_minutes": self.focus_minutes or 0,
            "recurrence": self.recurrence or "none",
            "goal_id": self.goal_id,
        }
