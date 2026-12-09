from datetime import datetime, timezone
from database.db import db


class Goal(db.Model):
    __tablename__ = "goals"

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, default="")
    category = db.Column(db.String(50), default="Goals")
    target_date = db.Column(db.String(20))
    created_at = db.Column(
        db.DateTime,
        default=lambda: datetime.now(timezone.utc)
    )
    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id"),
        nullable=False
    )

    tasks = db.relationship(
        "Task",
        backref="goal",
        lazy=True
    )

    def to_dict(self):
        total = len(self.tasks)
        completed = sum(1 for t in self.tasks if t.completed)
        progress = round((completed / total) * 100) if total > 0 else 0
        return {
            "id": self.id,
            "title": self.title,
            "description": self.description or "",
            "category": self.category or "Goals",
            "target_date": self.target_date,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "total_tasks": total,
            "completed_tasks": completed,
            "progress": progress,
        }
