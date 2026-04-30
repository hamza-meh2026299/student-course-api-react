"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.enrollCourse = exports.createStudent = exports.getStudents = void 0;
const Student_1 = __importDefault(require("../models/Student"));
const getStudents = async (req, res) => {
    try {
        const students = await Student_1.default.find().populate('courses');
        res.json(students);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getStudents = getStudents;
const createStudent = async (req, res) => {
    const student = new Student_1.default(req.body);
    try {
        const newStudent = await student.save();
        res.status(201).json(newStudent);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};
exports.createStudent = createStudent;
const enrollCourse = async (req, res) => {
    const { studentId, courseId } = req.body;
    try {
        const student = await Student_1.default.findById(studentId);
        if (!student)
            return res.status(404).json({ message: 'Student not found' });
        if (!student.courses.includes(courseId)) {
            student.courses.push(courseId);
            await student.save();
        }
        res.json(student);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};
exports.enrollCourse = enrollCourse;
//# sourceMappingURL=studentController.js.map