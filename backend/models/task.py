from database.db import db

class Task(db.Model):
    __tablename__ = "tasks"

    id = db.Column(db.Integer, primary_key=True)

    title = db.Column(db.String(200), nullable=False)

    description = db.Column(db.Text)

    priority = db.Column(db.String(20), default="Medium")

    completed = db.Column(db.Boolean, default=False)

    # NEW
    status = db.Column(
        db.String(20),
        default="todo"
    )

    due_date = db.Column(db.String(20))

    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id"),
        nullable=False
    )