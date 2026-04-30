import { Request, Response } from 'express';
import Student from '../models/Student';

export const getStudents = async (req: Request, res: Response) => {
  try {
    const students = await Student.find().populate('courses');
    res.json(students);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createStudent = async (req: Request, res: Response) => {
  const student = new Student(req.body);
  try {
    const newStudent = await student.save();
    res.status(201).json(newStudent);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const enrollCourse = async (req: Request, res: Response) => {
  const { studentId, courseId } = req.body;
  try {
    const student = await Student.findById(studentId);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    
    if (!student.courses.includes(courseId)) {
      student.courses.push(courseId);
      await student.save();
    }
    res.json(student);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
