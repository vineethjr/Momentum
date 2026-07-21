import os

BASE_DIR = os.path.abspath(os.path.dirname(__file__))


class Config:
    SECRET_KEY = "momentum-secret-key"
    JWT_SECRET_KEY = "Momentum@2026_SuperSecureJWTSecretKey_ForAuthentication_123456"

    SQLALCHEMY_DATABASE_URI = "sqlite:///" + os.path.join(BASE_DIR, "momentum.db")
    SQLALCHEMY_TRACK_MODIFICATIONS = False