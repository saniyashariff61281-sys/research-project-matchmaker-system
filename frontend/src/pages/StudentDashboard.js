import React from "react";

function StudentDashboard() {
  const student = JSON.parse(localStorage.getItem("student"));

  return (
    <div>
      <h1>Student Dashboard</h1>

      <p>Name: {student?.name}</p>
      <p>Email: {student?.email}</p>
      <p>Department: {student?.department}</p>
      <p>Year: {student?.year}</p>
      <p>CGPA: {student?.cgpa}</p>
      <p>Skills: {student?.skills}</p>
      <p>Interests: {student?.interests}</p>
    </div>
  );
}

export default StudentDashboard;