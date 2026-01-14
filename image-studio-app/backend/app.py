# backend/app.py
from flask import Flask
from flask_cors import CORS

from config import Config
from models import db
from routes.auth_routes import auth_bp
from routes.image_routes import image_bp


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Allow all origins and methods during development.
    # This guarantees preflight OPTIONS returns 200 with proper headers. [web:270]
    CORS(app, supports_credentials=True)

    db.init_app(app)

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(image_bp, url_prefix="/api/images")

    @app.route("/api/health")
    def health():
        return {"status": "ok"}

    return app


if __name__ == "__main__":
    app = create_app()
    with app.app_context():
        db.create_all()
    app.run(host="0.0.0.0", port=5000, debug=True)
