import axios from "axios";
import { useState, useEffect } from "react";
function Dashboard() {
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState("");
const [newCourse, setNewCourse] = useState("");
const [searchTerm, setSearchTerm] = useState("");
  const [students, setStudents] = useState([
  { id: 1, name: "Rahul", course: "Computer Science" },
  { id: 2, name: "Anjali", course: "Electronics" },
  { id: 3, name: "Arun", course: "Mechanical" }
]);
useEffect(() => {
  axios
    .get("https://jsonplaceholder.typicode.com/users")
    .then((response) => {

const courses = [
  "Computer Science",
  "Electronics",
  "Mechanical",
  "Civil Engineering",
  "Data Science",
  "Artificial Intelligence",
  "Cyber Security",
  "Information Technology"
];

const apiStudents = response.data.map((user, index) => ({
  id: user.id,
  name: user.name,
  course: courses[index % courses.length]
}));
      setStudents(apiStudents);
    })
    .catch((error) => {
      console.log(error);
    });
}, []);
  return (
    <div>
      <h2>Dashboard Overview</h2>
      <p>Welcome to the Student Dashboard</p>

      <div className="cards">
        <div className="card">
          <h3>Total Students</h3>
          <p>{students.length}</p>
        </div>

        <div className="card">
          <h3>Active Courses</h3>
          <p>8</p>
        </div>

        <div className="card">
          <h3>Attendance</h3>
          <p>92%</p>
        </div>
      </div>
<div className="cards">
</div>

<input
  type="text"
  placeholder="Search students..."
  className="search-bar"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>

<div className="table-header">
  <h2>Students List</h2>
 </div>
<button
  className="add-btn"
  onClick={() => setShowForm(true)}
>
  Add Student
</button>
{showForm && (
  <div>
   <input
  type="text"
  placeholder="Student Name"
  value={newName}
  onChange={(e) => setNewName(e.target.value)}
/>
    <br /><br />

    <input
  type="text"
  placeholder="Course"
  value={newCourse}
  onChange={(e) => setNewCourse(e.target.value)}
/>

    <br /><br />

   <button
  onClick={() => {
    const newStudent = {
      id: students.length + 1,
      name: newName,
      course: newCourse
    };

    setStudents([...students, newStudent]);

    setNewName("");
    setNewCourse("");
    setShowForm(false);
  }}
>
  Save Student
</button>
  </div>
)}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
  {students
  .filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  )
  .map((student) => (
    <tr key={student.id}>
      <td>{student.id}</td>
      <td>{student.name}</td>
      <td>{student.course}</td>
      <td>
  <button
    onClick={() =>
      setStudents(
        students.filter((s) => s.id !== student.id)
      )
    }
  >
    Delete
  </button>
</td>
    </tr>
  ))}
</tbody>
      </table>
    </div>
  )
}

export default Dashboard