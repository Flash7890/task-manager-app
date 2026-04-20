const Task = require("../models/Task");
 
// GET /api/tasks — Get all tasks
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tasks", error: error.message });
  }
};
 
// POST /api/tasks — Create a new task
const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;
 
    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }
 
    const task = await Task.create({ title, description });
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: "Failed to create task", error: error.message });
  }
};
 
// PUT /api/tasks/:id — Update task status
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
 
    const task = await Task.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );
 
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
 
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ message: "Failed to update task", error: error.message });
  }
};
 
// DELETE /api/tasks/:id — Delete a task
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
 
    const task = await Task.findByIdAndDelete(id);
 
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
 
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete task", error: error.message });
  }
};
 
module.exports = { getAllTasks, createTask, updateTask, deleteTask };
 