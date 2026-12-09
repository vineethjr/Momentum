import os
from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager, jwt_required, get_jwt_identity

from config import Config
from database.db import db, run_sqlite_migrations
from routes.auth import auth
from routes.tasks import tasks
from routes.goals import goals
from routes.dashboard import dashboard

app = Flask(__name__)
app.config.from_object(Config)

cors_origins = os.environ.get("CORS_ORIGINS", "*")
CORS(app, resources={r"/api/*": {"origins": cors_origins.split(",") if cors_origins != "*" else "*"}})
jwt = JWTManager(app)
db.init_app(app)

app.register_blueprint(auth, url_prefix="/api/auth")
app.register_blueprint(tasks, url_prefix="/api/tasks")
app.register_blueprint(goals, url_prefix="/api/goals")
app.register_blueprint(dashboard, url_prefix="/api/dashboard")

run_sqlite_migrations(app)


@app.route("/")
def home():
    return {"message": "Momentum API Running"}


@app.route("/api/profile")
@jwt_required()
def profile():
    user_id = get_jwt_identity()
    return {
        "message": "Protected route",
        "user_id": user_id,
    }


@app.errorhandler(404)
def not_found(_err):
    return jsonify({"message": "Resource not found"}), 404


@app.errorhandler(500)
def server_error(_err):
    return jsonify({"message": "Internal server error"}), 500


if __name__ == "__main__":
    debug_mode = os.environ.get("FLASK_DEBUG", "true").lower() == "true"
    app.run(debug=debug_mode)
