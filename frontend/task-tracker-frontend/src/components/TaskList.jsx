import TaskItem from "./TaskItem";

const STYLES = `
  /* ── Form ── */
  .form {
    display: flex;
    gap: 8px;
    margin-bottom: 0;
  }
  .input {
    flex: 1;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 10px;
    padding: 11px 14px;
    font-family: inherit;
    font-size: 14px;
    color: #F5F5F3;
    outline: none;
    transition: border-color 0.2s, background 0.2s;
  }
  .input::placeholder { color: #4A4A4A; }
  .input:focus {
    border-color: rgba(124,110,255,0.6);
    background: rgba(124,110,255,0.07);
  }
  .btn-add {
    background: #7C6EFF;
    color: #fff;
    border: none;
    border-radius: 10px;
    padding: 0 20px;
    font-family: inherit;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.15s, transform 0.1s, box-shadow 0.15s;
    box-shadow: 0 0 0 rgba(124,110,255,0);
  }
  .btn-add:hover {
    background: #6A5CE8;
    box-shadow: 0 4px 20px rgba(124,110,255,0.35);
  }
  .btn-add:active { transform: scale(0.96); }

  /* ── Task list ── */
  .task-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  /* ── Task card ── */
  .task-card {
    display: flex;
    align-items: center;
    gap: 12px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 12px;
    padding: 13px 14px;
    transition: border-color 0.2s, background 0.2s;
    animation: slideIn 0.2s ease;
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateY(-5px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .task-card:hover {
    border-color: rgba(255,255,255,0.13);
    background: rgba(255,255,255,0.06);
  }
  .task-card.completed {
    border-color: rgba(124,110,255,0.15);
    background: rgba(124,110,255,0.04);
  }
  .task-card.editing {
    border-color: rgba(124,110,255,0.45);
    background: rgba(124,110,255,0.07);
  }

  /* ── Checkbox ── */
  .checkbox {
    width: 19px;
    height: 19px;
    border-radius: 6px;
    border: 1.5px solid rgba(255,255,255,0.18);
    background: transparent;
    cursor: pointer;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
  }
  .checkbox:hover {
    border-color: #7C6EFF;
    box-shadow: 0 0 0 3px rgba(124,110,255,0.15);
  }
  .checkbox.checked {
    background: #7C6EFF;
    border-color: #7C6EFF;
    box-shadow: 0 0 8px rgba(124,110,255,0.5);
  }

  /* ── Task title ── */
  .task-title {
    flex: 1;
    font-size: 14px;
    font-weight: 400;
    color: #E8E8E6;
    line-height: 1.4;
    cursor: pointer;
    transition: color 0.2s;
    user-select: none;
  }
  .task-title.completed {
    color: #3E3E3E;
    text-decoration: line-through;
    text-decoration-color: #3E3E3E;
  }

  /* ── Edit button ── */
  .btn-edit {
    background: none;
    border: none;
    color: #3A3A3A;
    cursor: pointer;
    padding: 5px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.15s, background 0.15s;
    flex-shrink: 0;
  }
  .btn-edit:hover {
    color: #7C6EFF;
    background: rgba(124,110,255,0.12);
  }
  .btn-edit:disabled {
    opacity: 0.15;
    cursor: not-allowed;
  }

  /* ── Save button ── */
  .btn-save {
    background: rgba(124,110,255,0.15);
    border: 1px solid rgba(124,110,255,0.35);
    color: #A89FFF;
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.15s, color 0.15s;
    flex-shrink: 0;
  }
  .btn-save:hover {
    background: rgba(124,110,255,0.3);
    color: #fff;
  }

  /* ── Inline edit input ── */
  .edit-input {
    flex: 1;
    background: rgba(124,110,255,0.08);
    border: 1px solid rgba(124,110,255,0.4);
    border-radius: 7px;
    padding: 5px 10px;
    font-family: inherit;
    font-size: 14px;
    color: #F5F5F3;
    outline: none;
  }

  /* ── Delete button ── */
  .btn-delete {
    background: none;
    border: none;
    color: #3A3A3A;
    cursor: pointer;
    padding: 5px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.15s, background 0.15s;
    flex-shrink: 0;
  }
  .btn-delete:hover {
    color: #FF5A5A;
    background: rgba(255,80,80,0.1);
  }
`;

const TaskList = ({ tasks, deleteTask, updateTask }) => {
  return (
    <>
      <style>{STYLES}</style>
      <div className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task._id}
            task={task}
            deleteTask={deleteTask}
            updateTask={updateTask}
          />
        ))}
      </div>
    </>
  );
};

export default TaskList;