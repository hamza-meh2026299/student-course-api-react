import React from 'react';
import './App.css';
import CourseList from './components/CourseList';
import StudentForm from './components/StudentForm';
import Enrollment from './components/Enrollment';
import CourseForm from './components/CourseForm';
import StudentList from './components/StudentList';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Online Learning Platform</h1>
        <p>Manage your students, courses, and enrollments in one place.</p>
      </header>
      
      <main className="dashboard-grid">
        <section className="card">
          <StudentForm />
        </section>

        <section className="card">
          <CourseForm />
        </section>

        <section className="card full-width">
          <Enrollment />
        </section>

        <section className="card">
          <CourseList />
        </section>

        <section className="card">
          <StudentList />
        </section>
      </main>
      
      <footer style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
        &copy; 2026 Online Learning Management System
      </footer>
    </div>
  );
}

export default App;
