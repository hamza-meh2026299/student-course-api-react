import express from 'express';
import { getCourses, createCourse } from '../controllers/courseController';

const router = express.Router();

router.get('/', getCourses);
router.post('/', createCourse);

export default router;
