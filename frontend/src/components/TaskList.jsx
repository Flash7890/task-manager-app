import TaskCard from "./TaskCard";

function TaskList({ tasks, onStatusToggle, onDelete }) {
  if (tasks.length === 0) {
    return <p className="empty">No tasks found.</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onStatusToggle={onStatusToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TaskList;