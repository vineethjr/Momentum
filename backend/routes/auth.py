from flask import Blueprint, request, jsonify

from werkzeug.security import (
    generate_password_hash,
    check_password_hash
)

from flask_jwt_extended import (
    create_access_token,
    jwt_required,
    get_jwt_identity,
)

from database.db import db
from models.user import User


auth = Blueprint("auth", __name__)




# -------------------- Register -------------------- #

@auth.route("/register", methods=["POST"])
def register():

    data = request.get_json()


    if not data:
        return jsonify({
            "message": "No input data provided"
        }), 400



    username = data.get("username", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "").strip()



    if not username or not email or not password:

        return jsonify({
            "message": "All fields are required"
        }), 400




    if User.query.filter_by(email=email).first():

        return jsonify({
            "message": "Email already exists"
        }), 400




    if User.query.filter_by(username=username).first():

        return jsonify({
            "message": "Username already exists"
        }), 400




    user = User(

        username=username,

        email=email,

        password=generate_password_hash(password)

    )


    db.session.add(user)

    db.session.commit()



    return jsonify({

        "message": "Registration successful",

        "user": {

            "id": user.id,

            "username": user.username,

            "email": user.email

        }

    }), 201







# -------------------- Login -------------------- #

@auth.route("/login", methods=["POST"])
def login():

    data = request.get_json()



    if not data:

        return jsonify({
            "message": "No input data provided"
        }),400




    email = data.get("email","").strip().lower()

    password = data.get("password","").strip()




    user = User.query.filter_by(
        email=email
    ).first()



    if not user:

        return jsonify({
            "message":"Invalid email or password"
        }),401




    if not check_password_hash(
        user.password,
        password
    ):

        return jsonify({
            "message":"Invalid email or password"
        }),401




    token = create_access_token(
        identity=str(user.id)
    )



    return jsonify({

        "message":"Login successful",

        "token":token,

        "user":{

            "id":user.id,

            "username":user.username,

            "email":user.email

        }

    }),200







# -------------------- Update Username -------------------- #

@auth.route("/update-username", methods=["PUT"])
@jwt_required()
def update_username():


    user_id = get_jwt_identity()


    data = request.get_json()



    new_username = data.get(
        "username",
        ""
    ).strip()



    if not new_username:

        return jsonify({
            "message":"Username is required"
        }),400




    existing_user = User.query.filter_by(
        username=new_username
    ).first()



    if existing_user and str(existing_user.id) != user_id:

        return jsonify({
            "message":"Username already taken"
        }),400




    user = db.session.get(
        User,
        int(user_id)
    )



    if not user:

        return jsonify({
            "message":"User not found"
        }),404




    user.username = new_username


    db.session.commit()



    return jsonify({

        "message":"Username updated successfully",

        "username":user.username

    }),200







# -------------------- Update Password -------------------- #

@auth.route("/update-password", methods=["PUT"])
@jwt_required()
def update_password():


    user_id = get_jwt_identity()


    data = request.get_json()



    current_password = data.get(
        "currentPassword",
        ""
    )


    new_password = data.get(
        "newPassword",
        ""
    )




    if not current_password or not new_password:

        return jsonify({

            "message":"Both passwords are required"

        }),400




    user = db.session.get(
        User,
        int(user_id)
    )



    if not user:

        return jsonify({
            "message":"User not found"
        }),404




    if not check_password_hash(
        user.password,
        current_password
    ):

        return jsonify({

            "message":"Current password is incorrect"

        }),400




    user.password = generate_password_hash(
        new_password
    )



    db.session.commit()



    return jsonify({

        "message":"Password updated successfully"

    }),200