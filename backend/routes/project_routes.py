from flask import Blueprint, request, jsonify
from db import conn

project_bp = Blueprint('project_bp', __name__)

# ---------------- CREATE PROJECT ----------------
@project_bp.route('/create_project', methods=['POST'])
def create_project():
    data = request.json
    cursor = conn.cursor()

    query = """
    INSERT INTO projects (title, description, required_skills, faculty_id)
    VALUES (%s,%s,%s,%s)
    """

    values = (
        data.get('title'),
        data.get('description'),
        data.get('required_skills'),
        data.get('faculty_id')
    )

    cursor.execute(query, values)
    conn.commit()
    cursor.close()

    return jsonify({"message": "Project created successfully"})


# ---------------- GET ALL PROJECTS ----------------
@project_bp.route('/projects', methods=['GET'])
def get_projects():
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM projects")
    data = cursor.fetchall()

    cursor.close()

    return jsonify({"projects": data})


# ---------------- APPLY PROJECT (FIXED - NO DUPLICATES) ----------------
@project_bp.route('/apply_project', methods=['POST'])
def apply_project():

    data = request.json
    student_id = data.get("student_id")
    project_id = data.get("project_id")

    cursor = conn.cursor()

    # 🔥 CHECK IF ALREADY APPLIED
    cursor.execute("""
        SELECT * FROM applications
        WHERE student_id=%s AND project_id=%s
    """, (student_id, project_id))

    existing = cursor.fetchone()

    if existing:
        cursor.close()
        return jsonify({"message": "Already Applied"}), 200

    # 🔥 INSERT NEW APPLICATION
    cursor.execute("""
        INSERT INTO applications (student_id, project_id, status)
        VALUES (%s, %s, %s)
    """, (student_id, project_id, "Pending"))

    conn.commit()
    cursor.close()

    return jsonify({"message": "Application Submitted"})


# ---------------- MY APPLICATIONS ----------------
@project_bp.route('/my_applications/<int:student_id>')
def my_applications(student_id):

    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT 
            p.id,
            p.title,
            p.description,
            a.status
        FROM applications a
        JOIN projects p ON a.project_id = p.id
        WHERE a.student_id = %s
    """, (student_id,))

    data = cursor.fetchall()
    cursor.close()

    return jsonify(data)