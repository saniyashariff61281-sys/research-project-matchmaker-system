import React, { useEffect, useState } from "react";

function App() {
  const [projects, setProjects] = useState([]);
  const [role, setRole] = useState(null);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [showRegister, setShowRegister] = useState(false);
  const [registerType, setRegisterType] = useState("student");

  // Student register
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [studentPassword, setStudentPassword] = useState("");
  const [studentDepartment, setStudentDepartment] = useState("");

  // Faculty register
  const [facultyName, setFacultyName] = useState("");
  const [facultyEmail, setFacultyEmail] = useState("");
  const [facultyPassword, setFacultyPassword] = useState("");
  const [facultyDepartment, setFacultyDepartment] = useState("");

  const [search, setSearch] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("role");
    if (saved) setRole(saved);

    fetch("http://localhost:5000/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data || []))
      .catch(() => console.log("backend error"));
  }, []);

  // LOGIN
  const login = async (type) => {
    const url =
      type === "student"
        ? "http://localhost:5000/login_student"
        : "http://localhost:5000/login_faculty";

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: loginEmail,
        password: loginPassword,
      }),
    });

    const data = await res.json();

    if (data.success) {
      localStorage.setItem("role", type);
      setRole(type);
    } else {
      alert("Login failed");
    }
  };

  // REGISTER
  const register = async () => {
    const url =
      registerType === "student"
        ? "http://localhost:5000/register_student"
        : "http://localhost:5000/register_faculty";

    const body =
      registerType === "student"
        ? {
            name: studentName,
            email: studentEmail,
            password: studentPassword,
            department: studentDepartment,
          }
        : {
            name: facultyName,
            email: facultyEmail,
            password: facultyPassword,
            department: facultyDepartment,
          };

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    alert(data.message || "Registered");

    setShowRegister(false);
  };

  const filtered = projects.filter((p) =>
    p.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>🎓 Research Matchmaker System</h1>

      {/* LOGIN */}
      {!role && (
        <div>
          <input
            placeholder="Email"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
          />
          <br />
          <input
            placeholder="Password"
            type="password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
          />
          <br />

          <button onClick={() => login("student")}>Student Login</button>
          <button onClick={() => login("faculty")}>Faculty Login</button>

          <br />

          <button onClick={() => setShowRegister(!showRegister)}>
            {showRegister ? "Hide Register" : "Show Register"}
          </button>

          {/* REGISTER */}
          {showRegister && (
            <div style={{ marginTop: 20 }}>
              <h3>Register</h3>

              <select
                value={registerType}
                onChange={(e) => setRegisterType(e.target.value)}
              >
                <option value="student">Student</option>
                <option value="faculty">Faculty</option>
              </select>

              {registerType === "student" ? (
                <div>
                  <input
                    placeholder="Name"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                  />
                  <input
                    placeholder="Email"
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                  />
                  <input
                    placeholder="Password"
                    type="password"
                    value={studentPassword}
                    onChange={(e) => setStudentPassword(e.target.value)}
                  />
                  <input
                    placeholder="Department"
                    value={studentDepartment}
                    onChange={(e) => setStudentDepartment(e.target.value)}
                  />
                </div>
              ) : (
                <div>
                  <input
                    placeholder="Name"
                    value={facultyName}
                    onChange={(e) => setFacultyName(e.target.value)}
                  />
                  <input
                    placeholder="Email"
                    value={facultyEmail}
                    onChange={(e) => setFacultyEmail(e.target.value)}
                  />
                  <input
                    placeholder="Password"
                    type="password"
                    value={facultyPassword}
                    onChange={(e) => setFacultyPassword(e.target.value)}
                  />
                  <input
                    placeholder="Department"
                    value={facultyDepartment}
                    onChange={(e) => setFacultyDepartment(e.target.value)}
                  />
                </div>
              )}

              <button onClick={register}>Register</button>
            </div>
          )}
        </div>
      )}

      {/* DASHBOARD */}
      {role && (
        <div>
          <button onClick={() => setRole(null)}>Logout</button>

          <h3>Projects</h3>

          <input
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {filtered.map((p) => (
            <div key={p.id} style={{ border: "1px solid gray", margin: 10 }}>
              <h4>{p.title}</h4>
              <p>{p.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;