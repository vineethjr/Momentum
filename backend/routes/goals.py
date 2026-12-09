from datetime import datetime
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from database.db import db
from models.goal import Goal
from models.task import Task

goals = Blueprint("goals", __name__)


def _validate_date(value):
    if not value:
        return None
    val = str(value).strip()
    if not val:
        return None
    try:
        datetime.strptime(val, "%Y-%m-%d")
        return val
    except ValueError:
        return False


@goals.route("/", methods=["GET"])
@jwt_required()
def get_goals():
    user_id = int(get_jwt_identity())
    goals_list = Goal.query.filter_by(user_id=user_id).order_by(Goal.id.desc()).all()
    return jsonify([g.to_dict() for g in goals_list]), 200


@goals.route("/", methods=["POST"])
@jwt_required()
def create_goal():
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"message": "No input data provided"}), 400

    title = (data.get("title") or "").strip()
    if not title:
        return jsonify({"message": "Goal title is required"}), 400

    target_date = _validate_date(data.get("target_date"))
    if target_date is False:
        return jsonify({"message": "Invalid target_date format (expected YYYY-MM-DD)"}), 400

    user_id = int(get_jwt_identity())
    goal = Goal(
        title=title,
        description=(data.get("description") or "").strip(),
        category=(data.get("category") or "Goals").strip() or "Goals",
        target_date=target_date,
        user_id=user_id,
    )
    db.session.add(goal)
    db.session.commit()

    return jsonify({
        "message": "Goal created successfully",
        "goal": goal.to_dict(),
    }), 201


@goals.route("/<int:id>", methods=["PUT"])
@jwt_required()
def update_goal(id):
    user_id = int(get_jwt_identity())
    goal = Goal.query.filter_by(id=id, user_id=user_id).first()
    if not goal:
        return jsonify({"message": "Goal not found"}), 404

    data = request.get_json(silent=True)
    if not data:
        return jsonify({"message": "No input data provided"}), 400

    if "title" in data:
        title = (data.get("title") or "").strip()
        if not title:
            return jsonify({"message": "Goal title cannot be empty"}), 400
        goal.title = title

    if "description" in data:
        goal.description = (data.get("description") or "").strip()

    if "category" in data and data["category"]:
        goal.category = data["category"]

    if "target_date" in data:
        target_date = _validate_date(data.get("target_date"))
        if target_date is False:
            return jsonify({"message": "Invalid target_date format (expected YYYY-MM-DD)"}), 400
        goal.target_date = target_date

    db.session.commit()
    return jsonify({
        "message": "Goal updated successfully",
        "goal": goal.to_dict(),
    }), 200


@goals.route("/<int:id>", methods=["DELETE"])
@jwt_required()
def delete_goal(id):
    user_id = int(get_jwt_identity())
    goal = Goal.query.filter_by(id=id, user_id=user_id).first()
    if not goal:
        return jsonify({"message": "Goal not found"}), 404

    # Unlink tasks instead of deleting them
    Task.query.filter_by(goal_id=goal.id, user_id=user_id).update({"goal_id": None})
    db.session.delete(goal)
    db.session.commit()

    return jsonify({"message": "Goal deleted successfully"}), 200
