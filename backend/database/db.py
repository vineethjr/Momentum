from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import text

db = SQLAlchemy()


def run_sqlite_migrations(app):
    """Safely add new columns to existing SQLite tables without losing data."""
    with app.app_context():
        db.create_all()
        engine = db.engine
        if not str(engine.url).startswith("sqlite"):
            return

        with engine.connect() as conn:
            result = conn.execute(text("PRAGMA table_info(tasks)"))
            existing_cols = {row[1] for row in result.fetchall()}

            migrations = {
                "created_at": "ALTER TABLE tasks ADD COLUMN created_at DATETIME",
                "completed_at": "ALTER TABLE tasks ADD COLUMN completed_at DATETIME",
                "subtasks": "ALTER TABLE tasks ADD COLUMN subtasks TEXT DEFAULT '[]'",
                "focus_minutes": "ALTER TABLE tasks ADD COLUMN focus_minutes INTEGER DEFAULT 0",
                "recurrence": "ALTER TABLE tasks ADD COLUMN recurrence VARCHAR(20) DEFAULT 'none'",
                "goal_id": "ALTER TABLE tasks ADD COLUMN goal_id INTEGER REFERENCES goals(id)",
            }

            for col, sql in migrations.items():
                if col not in existing_cols:
                    conn.execute(text(sql))
            conn.commit()
