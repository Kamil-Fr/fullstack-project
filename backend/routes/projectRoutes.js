const express = require("express");
const router = express.Router();
const Project = require("../models/Project");
const sanitize = require("mongo-sanitize");

// GET all projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new project
router.post("/", async (req, res) => {
  try {
    const safeBody = sanitize(req.body);
    const project = new Project(safeBody);
    const savedProject = await project.save();
    res.status(201).json(savedProject);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;