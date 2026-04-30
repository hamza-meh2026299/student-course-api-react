import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Course {
  _id: string;
  title: string;
  description: string;
  instructor: string;
}

const CourseList: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/courses');
        setCourses(res.data);
      } catch (error) {
        console.error('Error fetching courses', error);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div>
      <h2 className="section-title">Available Courses</h2>
      {courses.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>No courses available yet.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {courses.map(course => (
            <div 
              key={course._id} 
              style={{ 
                padding: '1rem', 
                border: '1px solid var(--border)', 
                borderRadius: '0.5rem',
                backgroundColor: '#fcfcfc'
              }}
            >
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem', color: 'var(--primary)' }}>{course.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>{course.description}</p>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                Instructor: {course.instructor}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseList;
