# Research Project Matchmaker System

A full-stack web application that connects students with faculty research projects based on their skills and interests.

# Features

# Student Module
- Student Registration & Login
- View Available Research Projects
- Apply for Research Projects
- Skill-Based Project Matching
- Faculty Recommendation System
- Match Score Calculation

# Faculty Module
- Faculty Registration & Login
- Create Research Projects
- View Student Applications
- Accept / Reject Applications
- Manage Research Opportunities

# Technology Stack
# Frontend
- React.js
- JavaScript
- CSS
# Backend
- Flask
- Python

# Database
- MySQL

# APIs
- REST APIs using Flask

# Project Structure

research-project-matchmaker-system

├── backend

│ ├── app.py

│ ├── uploads/

│ └── requirements.txt

├── frontend

│ ├── public/

│ ├── src/

│ └── package.json

├── README.md

└── .gitignore

# Database Tables

# Students
- id
- name
- email
- password
- department
- year
- cgpa
- skills
- interests
- resume_path

# Faculty
- id
- name
- email
- password
- department
- skills
- interests
- contact

# Projects
- id
- title
- description
- required_skills
- faculty_id

# Applications
- id
- student_id
- project_id
- status

## Installation

# Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

# Frontend

```bash
cd frontend
npm install
npm start
```

## Future Enhancements

- AI-based Recommendation Engine
- Resume Parsing
- Email Notifications
- Research Analytics Dashboard
- Chat System for Faculty and Students

# System Architecture
┌───────────────────────────────────────────────────────┐
│                    END USERS                          │
├───────────────────────────┬───────────────────────────┤
│          Student          │          Faculty          │
└──────────────┬────────────┴────────────┬──────────────┘
               │                         │
               └─────────────┬───────────┘
                             │
                             ▼
┌───────────────────────────────────────────────────────┐
│                  REACT FRONTEND                       │
│                                                       │
│ • Login & Registration                                │
│ • Project Dashboard                                   │
│ • Project Search                                      │
│ • Application Management                              │
│ • Faculty Recommendation UI                           │
│ • Match Score Visualization                           │
└───────────────────────┬───────────────────────────────┘
                        │ REST APIs
                        ▼
┌───────────────────────────────────────────────────────┐
│                   FLASK BACKEND                       │
├───────────────────────────────────────────────────────┤
│ Authentication Module                                 │
│ • Student Login                                       │
│ • Faculty Login                                       │
│                                                       │
│ Project Management Module                             │
│ • Create Project                                      │
│ • View Projects                                       │
│                                                       │
│ Application Management Module                         │
│ • Apply Project                                       │
│ • Accept/Reject Applications                          │
│                                                       │
│ Matchmaking Engine                                    │
│ • Skill Matching                                      │
│ • Interest Matching                                   │
│ • Match Score Calculation                             │
│                                                       │
│ Faculty Recommendation Engine                         │
│ • Faculty Skill Analysis                              │
│ • Research Interest Matching                          │
└───────────────────────┬───────────────────────────────┘
                        │ SQL Queries
                        ▼
┌───────────────────────────────────────────────────────┐
│                    MYSQL DATABASE                     │
├───────────────────────────────────────────────────────┤
│ Students Table                                        │
│ Faculty Table                                         │
│ Projects Table                                        │
│ Applications Table                                    │
└───────────────────────────────────────────────────────┘

<img width="1920" height="1080" alt="Screenshot (292)" src="https://github.com/user-attachments/assets/90e629cc-05a4-49e3-a94f-f6e9b29be2d8" />

<img width="1920" height="1080" alt="Screenshot (292)" src="https://github.com/user-attachments/assets/bc5c1af2-2966-47a6-9248-39b8e741d75f" />

## Author

Saniya Shariff
Bachelor of Engineering
Computer Science & Engineering
