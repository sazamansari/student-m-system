import React, { useState, useEffect } from 'react';
import './index.css';

function App() {
  // Advanced Feature 1: Local Storage (Saves data even if you refresh the page)
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem('students_data');
    if (savedStudents) {
      return JSON.parse(savedStudents);
    } else {
      return [{ id: 1, name: 'Rahul Sharma', course: 'Computer Science' }];
    }
  });

  const [name, setName] = useState('');
  const [course, setCourse] = useState('');
  
  // Advanced Feature 2: Search Filter functionality
  const [searchTerm, setSearchTerm] = useState('');

  // Save to Local Storage whenever students list changes
  useEffect(() => {
    localStorage.setItem('students_data', JSON.stringify(students));
  }, [students]);

  const addStudent = (e) => {
    e.preventDefault();
    if (!name || !course) return;

    const newStudent = {
      id: Date.now(),
      name: name,
      course: course
    };

    setStudents([...students, newStudent]);
    setName('');
    setCourse('');
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  // Filter students based on the search term
  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.course.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Student Management System</h1>
      
      <form onSubmit={addStudent} className="form">
        <div>
          <label>Name:</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="Enter student name"
          />
        </div>
        <div>
          <label>Course:</label>
          <input 
            type="text" 
            value={course} 
            onChange={(e) => setCourse(e.target.value)} 
            placeholder="Enter course name"
          />
        </div>
        <button type="submit">Add Student</button>
      </form>

      <h2>Student List</h2>
      
      {/* Search Input for Presentation */}
      <div className="search-box">
        <input 
          type="text" 
          placeholder="🔍 Search students..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredStudents.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <ul className="student-list">
          {filteredStudents.map(student => (
            <li key={student.id} className="student-item">
              <div>
                <strong>{student.name}</strong> - {student.course}
              </div>
              <button onClick={() => deleteStudent(student.id)} className="delete-btn">
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
