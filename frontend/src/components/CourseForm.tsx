import React, { useState } from 'react';
import axios from 'axios';

const CourseForm: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [instructor, setInstructor] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/courses', { title, description, instructor });
      alert('Course added!');
      setTitle('');
      setDescription('');
      setInstructor('');
    } catch (error) {
      alert('Error adding course');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="section-title">Add New Course</h2>
      
      <div className="input-group">
        <label className="input-label">Course Title</label>
        <input 
          className="input-field"
          value={title} 
          onChange={e => setTitle(e.target.value)} 
          placeholder="e.g. Introduction to React" 
          required 
        />
      </div>

      <div className="input-group">
        <label className="input-label">Description</label>
        <input 
          className="input-field"
          value={description} 
          onChange={e => setDescription(e.target.value)} 
          placeholder="e.g. Learn the basics of React development" 
          required 
        />
      </div>

      <div className="input-group">
        <label className="input-label">Instructor Name</label>
        <input 
          className="input-field"
          value={instructor} 
          onChange={e => setInstructor(e.target.value)} 
          placeholder="e.g. Jane Smith" 
          required 
        />
      </div>

      <button type="submit" className="btn-primary" style={{ width: '100%' }}>
        Create Course
      </button>
    </form>
  );
};

export default CourseForm;
