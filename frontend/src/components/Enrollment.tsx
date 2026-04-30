import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Enrollment: React.FC = () => {
  const [students, setStudents] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/api/students').then(res => setStudents(res.data));
    axios.get('http://localhost:5000/api/courses').then(res => setCourses(res.data));
  }, []);

  const handleEnroll = async () => {
    if (!selectedStudent || !selectedCourse) {
      alert('Please select both a student and a course');
      return;
    }
    try {
      await axios.post('http://localhost:5000/api/students/enroll', {
        studentId: selectedStudent,
        courseId: selectedCourse
      });
      alert('Enrolled successfully!');
    } catch (error) {
      alert('Enrollment failed');
    }
  };

  return (
    <div>
      <h2 className="section-title">Quick Enrollment</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
        Assign a student to a course by selecting them from the lists below.
      </p>
      
      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <div className="input-group" style={{ flex: '1', minWidth: '200px', marginBottom: 0 }}>
          <label className="input-label">Select Student</label>
          <select 
            className="input-field"
            onChange={e => setSelectedStudent(e.target.value)}
            value={selectedStudent}
          >
            <option value="">Choose a student...</option>
            {students.map(s => <option key={s._id} value={s._id}>{s.name} ({s.email})</option>)}
          </select>
        </div>

        <div className="input-group" style={{ flex: '1', minWidth: '200px', marginBottom: 0 }}>
          <label className="input-label">Select Course</label>
          <select 
            className="input-field"
            onChange={e => setSelectedCourse(e.target.value)}
            value={selectedCourse}
          >
            <option value="">Choose a course...</option>
            {courses.map(c => <option key={c._id} value={c._id}>{c.title}</option>)}
          </select>
        </div>

        <button 
          onClick={handleEnroll} 
          className="btn-primary"
          style={{ height: '45px', padding: '0 2rem' }}
        >
          Enroll Now
        </button>
      </div>
    </div>
  );
};

export default Enrollment;
