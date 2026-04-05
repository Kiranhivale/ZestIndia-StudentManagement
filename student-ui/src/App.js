// src/App.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE = 'https://localhost:7001/api';

function App() {
  // Application State
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [isRegistering, setIsRegistering] = useState(false);
  const [students, setStudents] = useState([]);
  
  // Form States
  const [authForm, setAuthForm] = useState({ name: '', email: '', username: '', password: '' });
  const [studentForm, setStudentForm] = useState({ id: 0, name: '', email: '', age: '', course: '' });
  const [isEditing, setIsEditing] = useState(false);

  // --- AUTHENTICATION METHODS ---
  const handleAuthChange = (e) => setAuthForm({ ...authForm, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE}/Auth/register`, authForm);
      alert("Registration successful! Please log in.");
      setIsRegistering(false);
      setAuthForm({ name: '', email: '', username: '', password: '' });
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed.");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_BASE}/Auth/login`, { username: authForm.username, password: authForm.password });
      const newToken = res.data.token;
      setToken(newToken);
      localStorage.setItem('token', newToken); // Keep user logged in after refresh
    } catch (error) {
      alert("Invalid credentials.");
    }
  };

  const handleLogout = () => {
    setToken('');
    localStorage.removeItem('token');
    setStudents([]);
  };

  // --- STUDENT API METHODS ---
  const fetchStudents = async () => {
    try {
      const res = await axios.get(`${API_BASE}/Students`, { headers: { Authorization: `Bearer ${token}` } });
      setStudents(res.data);
    } catch (error) {
      if (error.response?.status === 401) handleLogout(); // Token expired
    }
  };

  // Fetch students whenever the token changes (i.e., upon login)
  useEffect(() => {
    if (token) fetchStudents();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const handleStudentChange = (e) => setStudentForm({ ...studentForm, [e.target.name]: e.target.value });

  const handleSaveStudent = async (e) => {
    e.preventDefault();
    const config = { headers: { Authorization: `Bearer ${token}` } };
    try {
      if (isEditing) {
        await axios.put(`${API_BASE}/Students/${studentForm.id}`, studentForm, config);
        alert("Student updated!");
      } else {
        await axios.post(`${API_BASE}/Students`, studentForm, config);
        alert("Student added!");
      }
      setStudentForm({ id: 0, name: '', email: '', age: '', course: '' });
      setIsEditing(false);
      fetchStudents();
    } catch (error) {
      alert("Failed to save student.");
    }
  };

  const handleEditClick = (student) => {
    setStudentForm(student);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        await axios.delete(`${API_BASE}/Students/${id}`, { headers: { Authorization: `Bearer ${token}` } });
        fetchStudents();
      } catch (error) {
        alert("Failed to delete student.");
      }
    }
  };

  

  // Not Logged In (Show Login or Register)
  if (!token) {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <h2>{isRegistering ? "Create Account" : "Admin Login"}</h2>
          <form onSubmit={isRegistering ? handleRegister : handleLogin}>
            
            {/* Show Name and Email only if Registering */}
            {isRegistering && (
              <>
                <input className="form-group" type="text" name="name" placeholder="Full Name" value={authForm.name} onChange={handleAuthChange} required />
                <input className="form-group" type="email" name="email" placeholder="Email Address" value={authForm.email} onChange={handleAuthChange} required />
              </>
            )}
            
            <input className="form-group" type="text" name="username" placeholder="Username" value={authForm.username} onChange={handleAuthChange} required />
            <input className="form-group" type="password" name="password" placeholder="Password" value={authForm.password} onChange={handleAuthChange} required />
            
            <button type="submit">{isRegistering ? "Register" : "Login"}</button>
          </form>
          
          <div className="toggle-link" onClick={() => setIsRegistering(!isRegistering)}>
            {isRegistering ? "Already have an account? Login here." : "Need an account? Register here."}
          </div>
        </div>
      </div>
    );
  }

  // Logged In (Dashboard)
  return (
    <div className="app-container">
      <div className="header">
        <h2>Zest India Student Management</h2>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      <div className="dashboard-grid">
        {/* Left Side: Form */}
        <div className="card">
          <h3>{isEditing ? "Edit Student" : "Add New Student"}</h3>
          <br/>
          <form onSubmit={handleSaveStudent}>
            <input className="form-group" type="text" name="name" placeholder="Student Name" value={studentForm.name} onChange={handleStudentChange} required />
            <input className="form-group" type="email" name="email" placeholder="Student Email" value={studentForm.email} onChange={handleStudentChange} required />
            <input className="form-group" type="number" name="age" placeholder="Age" value={studentForm.age} onChange={handleStudentChange} required />
            <input className="form-group" type="text" name="course" placeholder="Course Name" value={studentForm.course} onChange={handleStudentChange} required />
            
            <button type="submit" style={{ backgroundColor: isEditing ? "#f39c12" : "#2ecc71" }}>
              {isEditing ? "Update Student" : "Save Student"}
            </button>
            {isEditing && (
               <button type="button" className="logout-btn" style={{marginTop: '10px'}} onClick={() => { setIsEditing(false); setStudentForm({ id: 0, name: '', email: '', age: '', course: '' }); }}>Cancel Edit</button>
            )}
          </form>
        </div>

        {/* Right Side: List */}
        <div className="card">
          <h3>Student List ({students.length})</h3>
          <br/>
          <div className="student-list">
            {students.length === 0 ? <p>No students found.</p> : null}
            {students.map(s => (
              <div className="student-item" key={s.id}>
                <div className="student-info">
                  <h4>{s.name}</h4>
                  <p>Email: {s.email} | Age: {s.age}</p>
                  <p>Course: <strong>{s.course}</strong></p>
                </div>
                <div className="actions-btn">
                  <button className="edit-btn" onClick={() => handleEditClick(s)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(s.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;