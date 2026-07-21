from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager, jwt_required, get_jwt_identity

from config import Config
from database.db import db
from routes.auth import auth
from routes.tasks import tasks

app = Flask(__name__)
app.config.from_object(Config)

CORS(app)

jwt = JWTManager(app)

db.init_app(app)

app.register_blueprint(auth, url_prefix="/api/auth")
app.register_blueprint(tasks, url_prefix="/api/tasks")

with app.app_context():
    db.create_all()


@app.route("/")
def home():
    return {"message": "Momentum API Running 🚀"}


@app.route("/profile")
@jwt_required()
def profile():
    user_id = get_jwt_identity()

    return {
        "message": "Protected route",
        "user_id": user_id
    }


if __name__ == "__main__":
    app.run(debug=True)