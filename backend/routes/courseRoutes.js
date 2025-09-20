const express = require("express");
const router = express.Router();
const Course = require("../models/Course");
const { protect, admin } = require("../middleware/authMiddleware");
const authMiddleware = protect; // alias for clarity

// Create
router.post("/", authMiddleware, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ msg: "Not allowed" });
  const course = new Course(req.body);
  await course.save();
  res.json(course);
});

// Read all
router.get("/", async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

// Read one
router.get("/:id", async (req, res) => {
  const course = await Course.findById(req.params.id);
  res.json(course);
});

// Update
router.put("/:id", authMiddleware, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ msg: "Not allowed" });
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(course);
});

// Delete
router.delete("/:id", authMiddleware, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ msg: "Not allowed" });
  await Course.findByIdAndDelete(req.params.id);
  res.json({ msg: "Course deleted" });
});

module.exports = router;
