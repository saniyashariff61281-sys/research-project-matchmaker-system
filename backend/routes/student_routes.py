from flask import Blueprint, request, jsonify
from db import conn

student_bp = Blueprint('student_bp', __name__)

@student_bp.route('/register_student', methods=['POST'])
def register_student():
    data = request.json
    cursor = conn.cursor()

    query = """
    INSERT INTO students
    (name, email, password, department, year, cgpa, skills, interests)
    VALUES (%s,%s,%s,%s,%s,%s,%s,%s)
    """

    values = (
        data.get('name'),
        data.get('email'),
        data.get('password'),
        data.get('department'),
        data.get('year'),
        data.get('cgpa'),
        data.get('skills'),
        data.get('interests')
    )

    cursor.execute(query, values)
    conn.commit()
    cursor.close()

    return jsonify({"message": "Student Registered Successfully"})


@student_bp.route('/students', methods=['GET'])
def get_students():
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM students")
    data = cursor.fetchall()

    cursor.close()

    return jsonify({"students": data})


@student_bp.route('/login_student', methods=['POST'])
def login_student():
    data = request.json

    print("Received Data:", data)

    cursor = conn.cursor(dictionary=True)

    query = """
    SELECT * FROM students
    WHERE email = %s AND password = %s
    """

    values = (
        data.get('email'),
        data.get('password')
    )

    print("Query Values:", values)

    cursor.execute(query, values)
    student = cursor.fetchone()

    print("Student Found:", student)

    cursor.close()

    if student:
        return jsonify({
            "message": "Login successful",
            "student": student
        })
    else:
        return jsonify({
            "message": "Invalid email or password"
        }), 401