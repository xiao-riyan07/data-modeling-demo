const express = require("express");

const router = express.Router();

const User = require("../models/user.model");
const Task = require("../models/task.model");

// CREATE USER + TASK
router.post("/create", async (req, res) => {
  try {
    const { name, email, title, description } = req.body;

    // Create User
    const user = await User.create({
      name,
      email,
    });

    // Create Task
    const task = await Task.create({
      title,
      description,
      userId: user._id,
    });

    res.status(201).json({
      success: true,
      user,
      task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// GET ALL TASKS WITH USER DATA
router.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find().populate("userId");

    res.status(200).json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
