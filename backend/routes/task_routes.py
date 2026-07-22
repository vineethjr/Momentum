from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from models import db, Task

task_bp = Blueprint("tasks", __name__, url_prefix="/api/tasks")


@task_bp.route("/", methods=["POST"])
@jwt_required()
def create_task():
    user_id = get_jwt_identity()
    data = request.get_json()

    task = Task(
        title=data["title"],
        description=data.get("description", ""),
        priority=data.get("priority", "Medium"),
        status=data.get("status", "Pending"),
        due_date=data.get("due_date"),
        user_id=user_id,
    )

    db.session.add(task)
    db.session.commit()

    return jsonify(task.to_dict()), 201


@task_bp.route("/", methods=["GET"])
@jwt_required()
def get_tasks():
    user_id = get_jwt_identity()

    tasks = Task.query.filter_by(user_id=user_id).all()

    return jsonify([task.to_dict() for task in tasks])


@task_bp.route("/<int:id>", methods=["PUT"])
@jwt_required()
def update_task(id):
    user_id = get_jwt_identity()

    task = Task.query.filter_by(id=id, user_id=user_id).first()

    if not task:
        return jsonify({"message": "Task not found"}), 404

    data = request.get_json()

    task.title = data.get("title", task.title)
    task.description = data.get("description", task.description)
    task.priority = data.get("priority", task.priority)
    task.status = data.get("status", task.status)
    task.due_date = data.get("due_date", task.due_date)

    db.session.commit()

    return jsonify(task.to_dict()), 200


@task_bp.route("/<int:id>", methods=["DELETE"])
@jwt_required()
def delete_task(id):
    user_id = get_jwt_identity()

    task = Task.query.filter_by(id=id, user_id=user_id).first()

    if not task:
        return jsonify({"message": "Task not found"}), 404

    db.session.delete(task)
    db.session.commit()

    return jsonify({"message": "Task deleted successfully"}), 200