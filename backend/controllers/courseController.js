const Course = require("../models/Course");

// Create course
const createCourse = async (req, res) => {
    const course = await Course.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json(course);
};

// Get all courses
const getCourses = async (req, res) => {
    const courses = await Course.find();
    res.json(courses);
};

// Get course by ID
const getCourseById = async (req, res) => {
    const course = await Course.findById(req.params.id);
    if (course) res.json(course);
    else res.status(404).json({ message: "Course not found" });
};

// Update course
const updateCourse = async (req, res) => {
    const course = await Course.findById(req.params.id);
    if (course) {
        course.title = req.body.title || course.title;
        course.description = req.body.description || course.description;
        course.lessons = req.body.lessons || course.lessons;
        const updatedCourse = await course.save();
        res.json(updatedCourse);
    } else res.status(404).json({ message: "Course not found" });
};

// Delete course
const deleteCourse = async (req, res) => {
    const course = await Course.findById(req.params.id);
    if (course) {
        await course.remove();
        res.json({ message: "Course removed" });
    } else res.status(404).json({ message: "Course not found" });
};

module.exports = { createCourse, getCourses, getCourseById, updateCourse, deleteCourse };
