import React, { useState } from 'react';
import axios from 'axios';

const StudentForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/students', { name, email });
      alert('Student registered!');
      setName('');
      setEmail('');
    } catch (error) {
      alert('Error registering student');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="section-title">Register Student</h2>
      
      <div className="input-group">
        <label className="input-label">Full Name</label>
        <input 
          className="input-field"
          value={name} 
          onChange={e => setName(e.target.value)} 
          placeholder="e.g. John Doe" 
          required 
        />
      </div>

      <div className="input-group">
        <label className="input-label">Email Address</label>
        <input 
          className="input-field"
          type="email"
          value={email} 
          onChange={e => setEmail(e.target.value)} 
          placeholder="e.g. john@example.com" 
          required 
        />
      </div>

      <button type="submit" className="btn-primary" style={{ width: '100%' }}>
        Register Student
      </button>
    </form>
  );
};

export default StudentForm;
