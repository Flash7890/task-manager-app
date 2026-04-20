const express = require("express");
const router = express.Router();
const {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
 
router.get("/", getAllTasks);       // Read all tasks
router.post("/", createTask);       // Create task
router.put("/:id", updateTask);     // Update task status
router.delete("/:id", deleteTask);  // Delete task
 
module.exports = router;