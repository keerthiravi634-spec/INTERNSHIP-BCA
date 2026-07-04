import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(3);

  const students = [
    {
      name: "Keerthi",
      age: 20,
      city: "Chennai",
      marks: 95,
      course: "BCA",
    },
    {
      name: "Ravi",
      age: 21,
      city: "Madurai",
      marks: 82,
      course: "",
    },
    {
      name: "Priya",
      age: 19,
      city: "Coimbatore",
      marks: 70,
      course: "B.Sc",
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Student Details</h1>

      <h3>Total Students: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increase Student Count
      </button>

      <hr />

      {students
        .filter((student) => student.marks > 75)
        .map((student, index) => (
          <div
            key={index}
            style={{
              border: "1px solid black",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{student.name}</h3>

            <p>Age: {student.age}</p>

            <p>City: {student.city}</p>

            <p>Marks: {student.marks}</p>

            {student.marks > 90 && (
              <p style={{ color: "green" }}> Topper</p>
            )}

            {student.course && <p>Course: {student.course}</p>}
          </div>
        ))}
    </div>
  );
}

export default App;