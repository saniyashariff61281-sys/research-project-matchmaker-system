from flask import Blueprint, request, jsonify
from db import conn

faculty_bp = Blueprint('faculty_bp', __name__)

# ---------------- FACULTY REGISTER ----------------
@faculty_bp.route('/faculty/register', methods=['POST'])
def register_faculty():
    data = request.json
    cursor = conn.cursor()

    query = """
    INSERT INTO faculty (name, email, password, department)
    VALUES (%s,%s,%s,%s)
    """

    values = (
        data.get('name'),
        data.get('email'),
        data.get('password'),
        data.get('department')
    )

    cursor.execute(query, values)
    conn.commit()
    cursor.close()

    return jsonify({"message": "Faculty registered successfully"})