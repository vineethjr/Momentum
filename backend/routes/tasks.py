from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from database.db import db
from models.task import Task

tasks = Blueprint("tasks", __name__)


@tasks.route("/", methods=["POST"])
@jwt_required()
def create_task():

    data = request.get_json()

    task = Task(
        title=data.get("title"),
        description=data.get("description"),
        priority=data.get("priority", "Medium"),
        due_date=data.get("due_date"),
        user_id=int(get_jwt_identity())
    )

    db.session.add(task)
    db.session.commit()

    return jsonify({
        "message": "Task created successfully"
    }), 201

@tasks.route("/", methods=["GET"])
@jwt_required()
def get_tasks():
    user_id = int(get_jwt_identity())

    tasks = Task.query.filter_by(user_id=user_id).all()

    result = []

    for task in tasks:
        result.append({
            "id": task.id,
            "title": task.title,
            "description": task.description,
            "priority": task.priority,
            "completed": task.completed,
            "due_date": task.due_date
        })

    return jsonify(result), 200