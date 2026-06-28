import TaskItem from "./TaskItem";

const STYLES = `
  /* ── Input ── */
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
    width: 19px; height: 19px;
    border-radius: 6px;
    border: 1.5px solid rgba(255,255,255,0.18);
    background: transparent;
    cursor: pointer;
    flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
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
`;

const TaskList = ({ tasks, deleteTask, updateTask }) => (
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

export default TaskList;