import { useState } from "react";

const CheckIcon = () => (
  <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
    <path
      d="M1 4L4 7L10 1"
      stroke="white"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TrashIcon = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <path
      d="M5 3V2.5A1.5 1.5 0 0 1 6.5 1h2A1.5 1.5 0 0 1 10 2.5V3m2 0H3m1 2l.5 7h6l.5-7"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path
      d="M9.5 1.5a1.414 1.414 0 0 1 2 2L4 11H2v-2L9.5 1.5Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SaveIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path
      d="M2 7.5L5.5 11L12 3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TaskItem = ({ task, deleteTask, updateTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);

  const handleSave = () => {
    const trimmed = editValue.trim();
    if (!trimmed) return;
    updateTask(task._id, { title: trimmed });
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setEditValue(task.title);
      setIsEditing(false);
    }
  };

  return (
    <div className={`task-card${task.completed ? " completed" : ""}${isEditing ? " editing" : ""}`}>
      {/* Checkbox — hidden while editing */}
      {!isEditing && (
        <button
          className={`checkbox${task.completed ? " checked" : ""}`}
          onClick={() => updateTask(task._id, { completed: !task.completed })}
          aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
        >
          {task.completed && <CheckIcon />}
        </button>
      )}

      {/* Title or inline edit input */}
      {isEditing ? (
        <input
          className="edit-input"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span
          className={`task-title${task.completed ? " completed" : ""}`}
          onClick={() => updateTask(task._id, { completed: !task.completed })}
        >
          {task.title}
        </span>
      )}

      {/* Action buttons */}
      {isEditing ? (
        <button
          className="btn-save"
          onClick={handleSave}
          aria-label="Save changes"
        >
          <SaveIcon />
        </button>
      ) : (
        <button
          className="btn-edit"
          onClick={() => {
            setEditValue(task.title);
            setIsEditing(true);
          }}
          aria-label="Edit task"
          disabled={task.completed}
        >
          <EditIcon />
        </button>
      )}

      <button
        className="btn-delete"
        onClick={() => deleteTask(task._id)}
        aria-label="Delete task"
      >
        <TrashIcon />
      </button>
    </div>
  );
};

export default TaskItem;