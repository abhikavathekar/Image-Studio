# backend/config.py
import os

class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY", "dev-secret-key")
    SQLALCHEMY_DATABASE_URI = os.environ.get(
        "DATABASE_URL",
        "postgresql://postgres:abhi@localhost:5432/image_studio"
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False
