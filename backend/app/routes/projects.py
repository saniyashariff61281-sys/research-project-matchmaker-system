from flask import Blueprint, jsonify
from app.db import get_db

projects_bp = Blueprint("projects", __name__)

@projects_bp.route("/projects", methods=["GET"])
def get_projects():
    db = get_db()

    if db is None:
        return jsonify({"error": "Database connection failed"}), 500

    cursor = db.cursor()

    cursor.execute("""
        SELECT id, title, description, required_skills, faculty_id
        FROM projects
    """)

    data = cursor.fetchall()

    cursor.close()
    db.close()

    return jsonify([
        {
            "id": p[0],
            "title": p[1],
            "description": p[2],
            "required_skills": p[3],
            "faculty_id": p[4]
        }
        for p in data
    ])