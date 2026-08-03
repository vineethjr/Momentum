from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from database.db import db
from models.task import Task

tasks = Blueprint("tasks", __name__)

# Allowed Categories
VALID_CATEGORIES = [
    "General",
    "Study",
    "Work",
    "Personal",
    "Fitness",
    "Finance",
    "Shopping",
    "Goals",
]


# ----------------------------
# Create Task
# ----------------------------
@tasks.route("/", methods=["POST"])
@jwt_required()
def create_task():

    data = request.get_json()

    category = data.get("category", "General")

    if category not in VALID_CATEGORIES:
        return jsonify({
            "message": "Invalid category"
        }), 400

    task = Task(
        title=data.get("title"),
        description=data.get("description"),
        priority=data.get("priority", "Medium"),
        category=category,
        status=data.get("status", "todo"),
        due_date=data.get("due_date"),
        user_id=int(get_jwt_identity())
    )

    db.session.add(task)
    db.session.commit()

    return jsonify({
        "message": "Task created successfully"
    }), 201


# ----------------------------
# Get All Tasks
# ----------------------------
@tasks.route("/", methods=["GET"])
@jwt_required()
def get_tasks():

    user_id = int(get_jwt_identity())

    tasks_list = Task.query.filter_by(user_id=user_id).all()

    result = []

    for task in tasks_list:
        result.append({
            "id": task.id,
            "title": task.title,
            "description": task.description,
            "priority": task.priority,
            "category": task.category,
            "completed": task.completed,
            "status": task.status,
            "due_date": task.due_date
        })

    return jsonify(result), 200


# ----------------------------
# Update Task
# ----------------------------
@tasks.route("/<int:id>", methods=["PUT"])
@jwt_required()
def update_task(id):

    user_id = int(get_jwt_identity())

    task = Task.query.filter_by(
        id=id,
        user_id=user_id
    ).first()

    if not task:
        return jsonify({
            "message": "Task not found"
        }), 404

    data = request.get_json()

    category = data.get("category", task.category)

    if category not in VALID_CATEGORIES:
        return jsonify({
            "message": "Invalid category"
        }), 400

    task.title = data.get("title", task.title)
    task.description = data.get("description", task.description)
    task.priority = data.get("priority", task.priority)
    task.category = category
    task.status = data.get("status", task.status)
    task.completed = data.get("completed", task.completed)
    task.due_date = data.get("due_date", task.due_date)

    db.session.commit()

    return jsonify({
        "message": "Task updated successfully"
    }), 200


# ----------------------------
# Delete Task
# ----------------------------
@tasks.route("/<int:id>", methods=["DELETE"])
@jwt_required()
def delete_task(id):

    user_id = int(get_jwt_identity())

    task = Task.query.filter_by(
        id=id,
        user_id=user_id
    ).first()

    if not task:
        return jsonify({
            "message": "Task not found"
        }), 404

    db.session.delete(task)
    db.session.commit()

    return jsonify({
        "message": "Task deleted successfully"
    }), 200