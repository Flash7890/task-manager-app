import axios from "axios";
 
const BASE_URL = "http://localhost:3000/api/tasks";
 
// Fetch all tasks
export const fetchTasks = () => axios.get(BASE_URL);
 
// Create a new task
export const createTask = (taskData) => axios.post(BASE_URL, taskData);
 
// Update task status (toggle Pending <-> Completed)
export const updateTask = (id, status) => axios.put(`${BASE_URL}/${id}`, { status });
 
// Delete a task
export const deleteTask = (id) => axios.delete(`${BASE_URL}/${id}`);