from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
import jwt
import datetime

app = Flask(__name__)
CORS(app)

SECRET_KEY = "mysecretkey"


# =========================
# DATABASE CONNECTION
# =========================
def get_db():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="root",
        database="research_matchmaker"
    )


# =========================
# HOME ROUTE
# =========================
@app.route("/")
def home():
    return jsonify({
        "message": "Research Matchmaker API Running"
    })


# =========================
# CLEAN TEXT PARSER
# =========================
def clean_set(text):
    if not text:
        return set()

    synonyms = {
        "ml": "machine learning",
        "ai": "artificial intelligence",
        "cv": "computer vision"
    }

    cleaned = set()

    for item in text.lower().split(","):
        item = item.strip()

        if item in ("", "na", "n/a"):
            continue

        item = synonyms.get(item, item)

        cleaned.add(item)

    return cleaned

# =========================
# REGISTER STUDENT
# =========================
@app.route('/register_student', methods=['POST'])
def register_student():
    data = request.json

    try:
        conn = get_db()
        cursor = conn.cursor()

        cursor.execute("""
            INSERT INTO students
            (name,email,password,department,year,cgpa,skills,interests)
            VALUES (%s,%s,%s,%s,%s,%s,%s,%s)
        """, (
            data.get("name"),
            data.get("email"),
            data.get("password"),
            data.get("department"),
            data.get("year", 1),
            data.get("cgpa", 0),
            data.get("skills", ""),
            data.get("interests", "")
        ))

        conn.commit()

        cursor.close()
        conn.close()

        return jsonify({
            "success": True,
            "message": "Student Registered"
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        })


# =========================
# REGISTER FACULTY
# =========================
@app.route('/register_faculty', methods=['POST'])
def register_faculty():
    data = request.json

    try:
        conn = get_db()
        cursor = conn.cursor()

        cursor.execute("""
            INSERT INTO faculty
            (name,email,password,department,skills,interests,contact)
            VALUES (%s,%s,%s,%s,%s,%s,%s)
        """, (
            data.get("name"),
            data.get("email"),
            data.get("password"),
            data.get("department"),
            data.get("skills", ""),
            data.get("interests", ""),
            data.get("contact", "")
        ))

        conn.commit()

        cursor.close()
        conn.close()

        return jsonify({
            "success": True,
            "message": "Faculty Registered"
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        })


# =========================
# LOGIN STUDENT
# =========================
@app.route('/login_student', methods=['POST'])
def login_student():
    data = request.json

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute(
        "SELECT id FROM students WHERE email=%s AND password=%s",
        (data["email"], data["password"])
    )

    user = cursor.fetchone()

    cursor.close()
    conn.close()

    if user:

        token = jwt.encode(
            {
                "student_id": user[0],
                "exp": datetime.datetime.utcnow() +
                       datetime.timedelta(hours=2)
            },
            SECRET_KEY,
            algorithm="HS256"
        )

        return jsonify({
            "success": True,
            "student_id": user[0],
            "token": token
        })

    return jsonify({
        "success": False
    })


# =========================
# LOGIN FACULTY
# =========================
@app.route('/login_faculty', methods=['POST'])
def login_faculty():
    data = request.json

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute(
        "SELECT id FROM faculty WHERE email=%s AND password=%s",
        (data["email"], data["password"])
    )

    faculty = cursor.fetchone()

    cursor.close()
    conn.close()

    if faculty:
        return jsonify({
            "success": True,
            "faculty_id": faculty[0]
        })

    return jsonify({
        "success": False
    })


# =========================
# GET PROJECTS
# =========================
@app.route('/projects', methods=['GET'])
def get_projects():

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT id,title,description,
        required_skills,faculty_id
        FROM projects
    """)

    rows = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify([
        {
            "id": row[0],
            "title": row[1],
            "description": row[2],
            "required_skills": row[3],
            "faculty_id": row[4]
        }
        for row in rows
    ])


# =========================
# MATCH PROJECT
# =========================
@app.route('/match_project/<int:student_id>/<int:project_id>')
def match_project(student_id, project_id):

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute(
        "SELECT skills, interests FROM students WHERE id=%s",
        (student_id,)
    )

    student = cursor.fetchone()

    cursor.execute(
        "SELECT required_skills FROM projects WHERE id=%s",
        (project_id,)
    )

    project = cursor.fetchone()

    cursor.close()
    conn.close()

    if not student or not project:
        return jsonify({
            "match_score": 0
        })

    student_skills = clean_set(student[0])
    student_interests = clean_set(student[1])

    project_skills = clean_set(project[0])

    student_all = student_skills | student_interests

    matched = student_all & project_skills

    score = 0

    if len(project_skills) > 0:
        score = round(
            (len(matched) / len(project_skills)) * 100,
            2
        )

    return jsonify({
        "match_score": score,
        "matched_skills": list(matched),
        "missing_skills": list(project_skills - student_all)
    })


# =========================
# FACULTY RECOMMENDATION
# =========================
@app.route('/recommend_faculty/<int:student_id>/<int:project_id>')
def recommend_faculty(student_id, project_id):

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT skills, interests
        FROM students
        WHERE id=%s
    """, (student_id,))
    student = cursor.fetchone()

    cursor.execute("""
        SELECT title, required_skills
        FROM projects
        WHERE id=%s
    """, (project_id,))
    project = cursor.fetchone()

    cursor.execute("""
        SELECT
        id,
        name,
        email,
        department,
        skills,
        interests,
        contact
        FROM faculty
    """)
    faculty_list = cursor.fetchall()

    cursor.close()
    conn.close()

    if not student or not project:
        return jsonify({
            "recommendations": []
        })

    student_skills = clean_set(student[0])
    student_interests = clean_set(student[1])

    project_title = project[0]
    project_skills = clean_set(project[1])

    combined = (
        student_skills |
        student_interests |
        project_skills
    )

    recommendations = []

    for faculty in faculty_list:

        faculty_id = faculty[0]
        faculty_name = faculty[1]
        email = faculty[2]
        department = faculty[3]
        skills = faculty[4]
        interests = faculty[5]
        contact = faculty[6]

        faculty_skills = clean_set(skills)
        faculty_interests = clean_set(interests)

        faculty_all = (
            faculty_skills |
            faculty_interests
        )

        matched = combined & faculty_all

        score = 0

        if len(faculty_all) > 0:
            score = round(
                (len(matched) / len(faculty_all)) * 100,
                2
            )

        if score >= 80:
            suggestion = "Excellent match - Highly recommended"
        elif score >= 50:
            suggestion = "Good match - Can collaborate"
        else:
            suggestion = "Average match - Can collaborate"

        recommendations.append({
            "faculty_id": faculty_id,
            "faculty_name": faculty_name,
            "email": email,
            "contact": contact,
            "department": department,
            "skills": list(faculty_skills),
            "interests": list(faculty_interests),
            "project": project_title,
            "score": score,
            "suggestion": suggestion
        })

    recommendations.sort(
        key=lambda x: x["score"],
        reverse=True
    )

    return jsonify({
        "recommendations": recommendations[:5]
    })


# =========================
# APPLY PROJECT
# =========================
@app.route('/apply_project', methods=['POST'])
def apply_project():

    data = request.json

    try:
        conn = get_db()
        cursor = conn.cursor()

        cursor.execute("""
            INSERT INTO applications
            (student_id, project_id, status)
            VALUES (%s,%s,%s)
        """, (
            data["student_id"],
            data["project_id"],
            "Pending"
        ))

        conn.commit()

        cursor.close()
        conn.close()

        return jsonify({
            "success": True,
            "message": "Applied Successfully"
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        })


# =========================
# RUN APP
# =========================
if __name__ == "__main__":
    app.run(debug=True)