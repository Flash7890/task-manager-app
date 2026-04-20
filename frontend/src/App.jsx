import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { fetchTasks, createTask, updateTask, deleteTask } from "./api/taskApi";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchTasks().then((res) => setTasks(res.data));
  }, []);

  const handleCreate = async (data) => {
    const res = await createTask(data);
    setTasks([res.data, ...tasks]);
  };

  const handleToggle = async (id, newStatus) => {
    const res = await updateTask(id, newStatus);
    setTasks(tasks.map((t) => (t._id === id ? res.data : t)));
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    setTasks(tasks.filter((t) => t._id !== id));
  };

  const filtered = tasks.filter((t) =>
    filter === "All" ? true : t.status === filter
  );

  return (
    <div className="container">
      <h1>Task Manager</h1>

      <TaskForm onTaskCreated={handleCreate} />

      <div className="filters">
        {["All", "Pending", "Completed"].map((f) => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <p className="count">
        {filtered.length} task{filtered.length !== 1 ? "s" : ""}
      </p>

      <TaskList
        tasks={filtered}
        onStatusToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;