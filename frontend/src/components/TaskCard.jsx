function TaskCard({ task, onStatusToggle, onDelete }) {
  const isCompleted = task.status === "Completed";
  const date = new Date(task.createdAt).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className={`task-card ${isCompleted ? "completed" : ""}`}>
      <div className="task-top">
        <h3 className="task-title">{task.title}</h3>
        <span className={`badge ${isCompleted ? "completed" : ""}`}>
          {task.status}
        </span>
      </div>

      {task.description && (
        <p className="task-desc">{task.description}</p>
      )}

      <div className="task-bottom">
        <span className="task-date">{date}</span>
        <div className="task-actions">
          <button
            onClick={() =>
              onStatusToggle(task._id, isCompleted ? "Pending" : "Completed")
            }
          >
            {isCompleted ? "Mark Pending" : "Mark Complete"}
          </button>
          <button className="btn-delete" onClick={() => onDelete(task._id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;