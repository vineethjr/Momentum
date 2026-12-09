import os
from datetime import timedelta
from dotenv import load_dotenv

BASE_DIR = os.path.abspath(os.path.dirname(__file__))
load_dotenv(os.path.join(BASE_DIR, ".env"))


class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY", "dev-momentum-secret-key-change-in-prod")
    JWT_SECRET_KEY = os.environ.get(
        "JWT_SECRET_KEY",
        "dev-momentum-jwt-secret-key-change-in-prod-2026"
    )
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(days=7)

    _default_db = (
        "sqlite:////tmp/momentum.db"
        if os.environ.get("VERCEL")
        else "sqlite:///" + os.path.join(BASE_DIR, "momentum.db")
    )
    SQLALCHEMY_DATABASE_URI = os.environ.get("DATABASE_URL", _default_db)
    if SQLALCHEMY_DATABASE_URI.startswith("postgres://"):
        SQLALCHEMY_DATABASE_URI = SQLALCHEMY_DATABASE_URI.replace("postgres://", "postgresql://", 1)
    SQLALCHEMY_TRACK_MODIFICATIONS = False
