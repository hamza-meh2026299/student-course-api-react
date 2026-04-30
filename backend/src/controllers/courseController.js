"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCourse = exports.getCourses = void 0;
const Course_1 = __importDefault(require("../models/Course"));
const getCourses = async (req, res) => {
    try {
        const courses = await Course_1.default.find();
        res.json(courses);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getCourses = getCourses;
const createCourse = async (req, res) => {
    const course = new Course_1.default(req.body);
    try {
        const newCourse = await course.save();
        res.status(201).json(newCourse);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};
exports.createCourse = createCourse;
//# sourceMappingURL=courseController.js.map