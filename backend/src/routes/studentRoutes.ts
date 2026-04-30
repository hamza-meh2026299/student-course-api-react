import express from 'express';
import { getStudents, createStudent, enrollCourse } from '../controllers/studentController';

const router = express.Router();

router.get('/', getStudents);
router.post('/', createStudent);
router.post('/enroll', enrollCourse);

export default router;
