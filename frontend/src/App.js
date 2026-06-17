import React, { useEffect, useState } from "react";


function App() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");

  const [role, setRole] = useState(null);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [showRegister, setShowRegister] = useState(false);

  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [studentPassword, setStudentPassword] = useState("");
  const [studentDepartment, setStudentDepartment] = useState("");
  const [studentSkills, setStudentSkills] = useState("");
  const [studentInterests, setStudentInterests] = useState("");

  const [facultyName, setFacultyName] = useState("");
  const [facultyEmail, setFacultyEmail] = useState("");
  const [facultyPassword, setFacultyPassword] = useState("");
  const [facultyDepartment, setFacultyDepartment] = useState("");
  const [facultySkills, setFacultySkills] = useState("");
  const [facultyInterests, setFacultyInterests] = useState("");
  const [facultyContact, setFacultyContact] = useState("");

  const [selectedProjectApps, setSelectedProjectApps] = useState([]);
  const [currentProjectId, setCurrentProjectId] = useState(null);
  const [matchScores, setMatchScores] = useState({});
  const [facultyRecommendations, setFacultyRecommendations] = useState({});

  const [showAddProject, setShowAddProject] = useState(false);

  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    required_skills: "",
  });

  // ✅ SEARCH ADDED
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const savedRole = localStorage.getItem("role");
    if (savedRole) setRole(savedRole);
  }, []);

  useEffect(() => {
    fetch("http://localhost:5000/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data || []))
      .catch(() => setError("Backend not reachable"));
  }, []);

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:5000/login_student", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword,
        }),
      });

      const data = await res.json();

      if (data.success) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("studentId", data.student_id);
        localStorage.setItem("role", "student");
        setRole("student");
      } else {
        alert("Invalid Credentials");
      }
    } catch {
      alert("Backend not reachable");
    }
  };

  const handleFacultyLogin = async () => {
    try {
      const res = await fetch("http://localhost:5000/login_faculty", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword,
        }),
      });

      const data = await res.json();

      if (data.success) {
        localStorage.setItem("facultyId", data.faculty_id);
        localStorage.setItem("role", "faculty");
        setRole("faculty");
      } else {
        alert("Invalid Faculty Credentials");
      }
    } catch {
      alert("Backend not reachable");
    }
  };

  const handleStudentRegister = async () => {
    try {
      const res = await fetch("http://localhost:5000/register_student", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: studentName,
          email: studentEmail,
          password: studentPassword,
          department: studentDepartment,
          year: 1,
          cgpa: 0,
          skills: studentSkills,
          interests: studentInterests,
        }),
      });

      const data = await res.json();

      if (data.success) {
        alert(data.message || "Student Registered Successfully");

        setStudentName("");
        setStudentEmail("");
        setStudentPassword("");
        setStudentDepartment("");
        setStudentSkills("");
        setStudentInterests("");
      } else {
        alert(data.error || data.message || "Registration Failed");
      }
    } catch {
      alert("Backend not reachable");
    }
  };

  const handleFacultyRegister = async () => {
    try {
      const res = await fetch("http://localhost:5000/register_faculty", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: facultyName,
          email: facultyEmail,
          password: facultyPassword,
          department: facultyDepartment,
          skills: facultySkills,
          interests: facultyInterests,
          contact: facultyContact,
        }),
      });

      const data = await res.json();

      if (data.success) {
        alert("Faculty Registered Successfully");

        setFacultyName("");
        setFacultyEmail("");
        setFacultyPassword("");
        setFacultyDepartment("");
        setFacultySkills("");
        setFacultyInterests("");
        setFacultyContact("");
      } else {
        alert(data.message || "Faculty Registration Failed");
      }
    } catch {
      alert("Backend not reachable");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    setRole(null);
  };

  const viewApplications = async (projectId) => {
    setCurrentProjectId(projectId);

    const res = await fetch(
      `http://localhost:5000/faculty_applications/${projectId}`
    );

    const data = await res.json();
    setSelectedProjectApps(data);
  };

  const updateStatus = async (id, status) => {
    await fetch(`http://localhost:5000/update_application/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (currentProjectId) viewApplications(currentProjectId);
  };

  const applyProject = async (projectId) => {
    try {
      const studentId = localStorage.getItem("studentId");

      const res = await fetch("http://localhost:5000/apply_project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_id: studentId,
          project_id: projectId,
        }),
      });

      const data = await res.json();

      if (data.success) alert("Applied Successfully");
      else alert(data.message);
    } catch {
      alert("Backend not reachable");
    }
  };

  const getMatchScore = async (projectId) => {
    try {
      const studentId = localStorage.getItem("studentId");

      const res = await fetch(
        `http://localhost:5000/match_project/${studentId}/${projectId}`
      );

      const data = await res.json();

      setMatchScores((prev) => ({
        ...prev,
        [projectId]: data,
      }));
    } catch {
      alert("Unable to calculate match score");
    }
  };
  const getFacultyRecommendation = async (projectId) => {
  try {
    const studentId = localStorage.getItem("studentId");

    const res = await fetch(
      `http://localhost:5000/recommend_faculty/${studentId}/${projectId}`
    );

    const data = await res.json();

    setFacultyRecommendations((prev) => ({
      ...prev,
      [projectId]: data.recommendations,
    }));
  } catch {
    alert("Unable to get faculty recommendations");
  }
};

  const handleCreateProject = async () => {
    try {
      const facultyId = localStorage.getItem("facultyId");

      const res = await fetch("http://localhost:5000/create_project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newProject.title,
          description: newProject.description,
          required_skills: newProject.required_skills,
          faculty_id: facultyId,
        }),
      });

      const data = await res.json();

      if (data.message) {
        alert(data.message);

        setNewProject({
          title: "",
          description: "",
          required_skills: "",
        });

        setShowAddProject(false);

        fetch("http://localhost:5000/projects")
          .then((res) => res.json())
          .then((data) => setProjects(data || []));
      }
    } catch {
      alert("Backend not reachable");
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.header}>🎓 Research Matchmaker System</h1>

      {error && <p style={styles.error}>{error}</p>}

      {role === null && (
        <div style={styles.center}>
          <div style={styles.card}>
            <h2>Login</h2>

            <input
              style={styles.input}
              placeholder="Email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
            />

            <input
              style={styles.input}
              type="password"
              placeholder="Password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
            />

            <div style={styles.row}>
              <button style={styles.primaryBtn} onClick={handleLogin}>
                Student Login
              </button>
              <button style={styles.secondaryBtn} onClick={handleFacultyLogin}>
                Faculty Login
              </button>
            </div>

            <button
              style={styles.linkBtn}
              onClick={() => setShowRegister(!showRegister)}
            >
              {showRegister ? "Hide Registration" : "Show Registration"}
            </button>
          </div>

          {showRegister && (
            <>
              <div style={styles.card}>
                <h2>Student Registration</h2>
                <input style={styles.input} placeholder="Name" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
                <input style={styles.input} placeholder="Email" value={studentEmail} onChange={(e) => setStudentEmail(e.target.value)} />
                <input style={styles.input} type="password" placeholder="Password" value={studentPassword} onChange={(e) => setStudentPassword(e.target.value)} />
                <input style={styles.input} placeholder="Department" value={studentDepartment} onChange={(e) => setStudentDepartment(e.target.value)} />
                <input style={styles.input} placeholder="Skills (Python, AI, ML)" value={studentSkills} onChange={(e) => setStudentSkills(e.target.value)} />
                <input style={styles.input} placeholder="Interests (Research, NLP)" value={studentInterests} onChange={(e) => setStudentInterests(e.target.value)} /> 
                <button style={styles.primaryBtn} onClick={handleStudentRegister}>Register Student</button>
              </div>

              <div style={styles.card}>
                <h2>Faculty Registration</h2>
                <input style={styles.input} placeholder="Faculty Name" value={facultyName} onChange={(e) => setFacultyName(e.target.value)} />
                <input style={styles.input} placeholder="Faculty Email" value={facultyEmail} onChange={(e) => setFacultyEmail(e.target.value)} />
                <input style={styles.input} type="password" placeholder="Faculty Password" value={facultyPassword} onChange={(e) => setFacultyPassword(e.target.value)} />
                <input style={styles.input} placeholder="Department" value={facultyDepartment} onChange={(e) => setFacultyDepartment(e.target.value)} />
                <input style={styles.input} placeholder="Skills"  value={facultySkills} onChange={(e) => setFacultySkills(e.target.value)} />
                <input style={styles.input} placeholder="Interests" value={facultyInterests} onChange={(e) => setFacultyInterests(e.target.value)} />
                <input style={styles.input} placeholder="Contact Number" value={facultyContact}  onChange={(e) => setFacultyContact(e.target.value)} /> 
                <button style={styles.primaryBtn} onClick={handleFacultyRegister}>Register Faculty</button>
              </div>
            </>
          )}
        </div>
      )}

      {role !== null && (
        <div style={styles.topBar}>
          <h2>{role === "student" ? "🎓 Student Dashboard" : "👨‍🏫 Faculty Dashboard"}</h2>
          <button style={styles.dangerBtn} onClick={handleLogout}>Logout</button>
        </div>
      )}

      {/* FACULTY */}
      {role === "faculty" && (
        <div style={styles.card}>
          <h3>All Projects</h3>

          <input
            style={styles.input}
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button style={styles.primaryBtn} onClick={() => setShowAddProject(!showAddProject)}>
            + Add New Project
          </button>

          {showAddProject && (
            <div style={styles.formBox}>
              <h3>Create New Project</h3>

              <input
                style={styles.input}
                placeholder="Project Title"
                value={newProject.title}
                onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
              />

              <textarea
                style={styles.input}
                placeholder="Project Description"
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
              />

              <input
                style={styles.input}
                placeholder="Required Skills"
                value={newProject.required_skills}
                onChange={(e) => setNewProject({ ...newProject, required_skills: e.target.value })}
              />

              <div style={styles.row}>
                <button style={styles.primaryBtn} onClick={handleCreateProject}>Create</button>
                <button style={styles.dangerBtn} onClick={() => setShowAddProject(false)}>Cancel</button>
              </div>
            </div>
          )}

          {projects
            .filter((p) =>
              p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
              p.description.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .map((p) => (
              <div key={p.id} style={styles.item}>
                <b>{p.title}</b>
                <p>{p.description}</p>
                <button style={styles.primaryBtn} onClick={() => viewApplications(p.id)}>
                  View Applications
                </button>
              </div>
            ))}

          <h3>Applications</h3>

          {selectedProjectApps.map((a) => (
            <div key={a.application_id} style={styles.item}>
              <p>{a.student_name}</p>
              <p>Status: {a.status}</p>

              <div style={styles.row}>
                <button style={styles.primaryBtn} onClick={() => updateStatus(a.application_id, "Accepted")}>Accept</button>
                <button style={styles.dangerBtn} onClick={() => updateStatus(a.application_id, "Rejected")}>Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* STUDENT */}
      {role === "student" && (
        <div style={styles.card}>
          <h3>Projects</h3>

          <input
            style={styles.input}
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {projects
            .filter((p) =>
              p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
              p.description.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .map((p) => (
              <div key={p.id} style={styles.item}>
                <b>{p.title}</b>
                <p>{p.description}</p>

                <div style={styles.row}>
  <button
    style={styles.primaryBtn}
    onClick={() => getMatchScore(p.id)}
  >
    Match Score
  </button>

  <button
    style={styles.secondaryBtn}
    onClick={() => applyProject(p.id)}
  >
    Apply
  </button>

  <button
    style={styles.recommendBtn}
    onClick={() => getFacultyRecommendation(p.id)}
  >
    Recommend Faculty
  </button>
</div>

                {matchScores[p.id] && (
  <div style={styles.resultBox}>
    <p>
      <b>Match:</b> {matchScores[p.id].match_score}%
    </p>

    <p>
      <b>Skills:</b>{" "}
      {matchScores[p.id].matched_skills?.join(", ")}
    </p>

    <p>
      <b>Missing:</b>{" "}
      {matchScores[p.id].missing_skills?.join(", ")}
    </p>
  </div>
)}

{/* FACULTY RECOMMENDATIONS */}
{facultyRecommendations[p.id] && (
  <div style={styles.recommendBox}>
    <h4>Recommended Faculty</h4>

    {facultyRecommendations[p.id].map((f, index) => (
      <div key={index} style={styles.facultyCard}>
        <p>
          <b>Name:</b> {f.faculty_name}
        </p>

        <p>
          <b>Email:</b> {f.email}
        </p>

        <p>
          <b>Contact:</b> {f.contact}
        </p>

        <p>
          <b>Department:</b> {f.department}
        </p>

        <p>
          <b>Skills:</b>{" "}
          {f.skills && f.skills.length > 0
            ? f.skills.join(", ")
            : "N/A"}
        </p>

        <p>
          <b>Interests:</b>{" "}
          {f.interests && f.interests.length > 0
            ? f.interests.join(", ")
            : "N/A"}
        </p>

        <p>
          <b>Project:</b> {f.project}
        </p>

        <p>
          <b>Score:</b> {f.score}%
        </p>

        <p>
          <b>Suggestion:</b> {f.suggestion}
        </p>
      </div>
    ))}
  </div>
)}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

const styles = {
 page: {
  fontFamily: "Segoe UI",
  padding: 20,
  minHeight: "100vh",

  backgroundImage: "url('/network-bg.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundAttachment: "fixed",
},

  center: {
    maxWidth: 500,
    margin: "auto",
  },

  header: {
  textAlign: "center",
  fontSize: 42,
  fontWeight: "700",
  color: "white",
  marginBottom: 30,
},

  card: {
  background: "rgba(255,255,255,0.15)",
  backdropFilter: "blur(12px)",

  padding: 20,
  marginTop: 20,
  borderRadius: 20,

  border: "1px solid rgba(255,255,255,0.2)",
  color: "white",
},

  input: {
    width: "100%",
    padding: 10,
    marginTop: 10,
  },

  row: {
    display: "flex",
    gap: 10,
    marginTop: 10,
  },

  item: {
  padding: 20,
  marginTop: 15,
  borderRadius: 16,

  background: "rgba(255,255,255,0.95)",

  color: "#1e293b",

  boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
},

  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  primaryBtn: {
    background: "#2563eb",
    color: "#fff",
    padding: "8px 12px",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },

  secondaryBtn: {
    background: "#10b981",
    color: "#fff",
    padding: "8px 12px",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },

  dangerBtn: {
    background: "#ef4444",
    color: "#fff",
    padding: "8px 12px",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },

  recommendBtn: {
    background: "#8b5cf6",
    color: "#fff",
    padding: "8px 12px",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },

  linkBtn: {
    background: "none",
    border: "none",
    color: "blue",
    cursor: "pointer",
  },

  error: {
    color: "red",
  },

  resultBox: {
    marginTop: 10,
    background: "#f0f9ff",
    padding: 10,
    borderRadius: 8,
  },

  formBox: {
    marginTop: 10,
    padding: 15,
    background: "#f9fafb",
    borderRadius: 8,
  },

  recommendBox: {
    marginTop: 15,
    padding: 15,
    background: "#f8fafc",
    borderRadius: 8,
    border: "1px solid #ddd",
  },

  facultyCard: {
    padding: 15,
    marginTop: 10,
    border: "1px solid #ddd",
    borderRadius: 8,
    background: "#fff",
  },
};

export default App;