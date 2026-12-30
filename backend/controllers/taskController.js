const Task = require("../models/Task");

// Create a task
const createTask = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ error: "Please enter a task title" });
    }
    if (description !== undefined && typeof description !== "string") {
      return res.status(400).json({ error: "Description must be text" });
    }

    const task = await Task.create({ title: title.trim(), description: description || "" });
    return res.status(201).json({ message: "Task created successfully", task });
  } catch (error) {
    next(error);
  }
};

// Get all tasks
const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    return res.status(200).json({ tasks });
  } catch (error) {
    next(error);
  }
};

// Get one task by its public UUID
const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findOne({ id: req.params.id });
    if (!task) return res.status(404).json({ error: "Task not found" });
    return res.status(200).json({ task });
  } catch (error) {
    next(error);
  }
};

// Update task details or completion status
const updateTask = async (req, res, next) => {
  try {
    const allowedFields = ["title", "description", "completed"];
    const updates = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "Please provide at least one field to update" });
    }
    if (updates.title !== undefined && (typeof updates.title !== "string" || !updates.title.trim())) {
      return res.status(400).json({ error: "Title must be a non-empty string" });
    }
    if (updates.description !== undefined && typeof updates.description !== "string") {
      return res.status(400).json({ error: "Description must be text" });
    }
    if (updates.completed !== undefined && typeof updates.completed !== "boolean") {
      return res.status(400).json({ error: "Completed must be true or false" });
    }
    if (updates.title !== undefined) updates.title = updates.title.trim();

    const task = await Task.findOneAndUpdate(
      { id: req.params.id },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!task) return res.status(404).json({ error: "Task not found" });
    return res.status(200).json({ message: "Task updated successfully", task });
  } catch (error) {
    next(error);
  }
};

// Delete task
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ id: req.params.id });
    if (!task) return res.status(404).json({ error: "Task not found" });
    return res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };
