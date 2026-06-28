import { useEffect, useState } from "react";
import API from "./api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  /* ── Animated background ── */
  body {
    font-family: 'Inter', sans-serif;
    color: #F5F5F3;
    min-height: 100vh;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 64px 16px 96px;
    position: relative;
    background: #0A0A0F;
    overflow-x: hidden;
  }

  /* Soft moving orbs */
  body::before,
  body::after {
    content: '';
    position: fixed;
    border-radius: 50%;
    filter: blur(100px);
    pointer-events: none;
    z-index: 0;
  }
  body::before {
    width: 520px;
    height: 520px;
    background: radial-gradient(circle, rgba(124,110,255,0.18) 0%, transparent 70%);
    top: -120px;
    left: 50%;
    transform: translateX(-60%);
    animation: floatA 12s ease-in-out infinite alternate;
  }
  body::after {
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(80,60,200,0.12) 0%, transparent 70%);
    bottom: 0px;
    right: 20%;
    animation: floatB 16s ease-in-out infinite alternate;
  }
  @keyframes floatA {
    0%   { transform: translateX(-60%) translateY(0px);   }
    100% { transform: translateX(-40%) translateY(60px);  }
  }
  @keyframes floatB {
    0%   { transform: translateY(0px) scale(1);    }
    100% { transform: translateY(-80px) scale(1.2); }
  }

  /* ── App wrapper ── */
  .app {
    width: 100%;
    max-width: 500px;
    position: relative;
    z-index: 1;
  }

  /* ── Header ── */
  .header {
    margin-bottom: 36px;
    text-align: center;
  }
  .header-eyebrow {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #7C6EFF;
    margin-bottom: 10px;
  }
  .header-title {
    font-size: 36px;
    font-weight: 600;
    letter-spacing: -0.03em;
    color: #F5F5F3;
    line-height: 1.1;
  }
  .header-subtitle {
    font-size: 13px;
    color: #6A6A6A;
    margin-top: 6px;
    min-height: 20px;
  }

  /* ── Progress bar ── */
  .progress-wrap {
    margin-top: 22px;
    display: flex;
    align-items: center;
    gap: 10px;
    max-width: 320px;
    margin-left: auto;
    margin-right: auto;
  }
  .progress-track {
    flex: 1;
    height: 3px;
    background: rgba(255,255,255,0.07);
    border-radius: 99px;
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #7C6EFF, #B8AEFF);
    border-radius: 99px;
    transition: width 0.5s cubic-bezier(.4,0,.2,1);
    box-shadow: 0 0 8px rgba(124,110,255,0.6);
  }
  .progress-label {
    font-size: 11px;
    color: #6A6A6A;
    white-space: nowrap;
    min-width: 30px;
    text-align: right;
  }

  /* ── Card panel (groups form + filters + list) ── */
  .panel {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 20px;
    padding: 24px;
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
  }

  /* ── Filters ── */
  .filters {
    display: flex;
    gap: 4px;
    margin-bottom: 16px;
  }
  .filter-btn {
    font-family: inherit;
    font-size: 12px;
    font-weight: 500;
    padding: 5px 14px;
    border-radius: 99px;
    border: 1px solid rgba(255,255,255,0.08);
    background: transparent;
    color: #6A6A6A;
    cursor: pointer;
    transition: all 0.15s;
  }
  .filter-btn:hover {
    border-color: rgba(255,255,255,0.18);
    color: #F5F5F3;
  }
  .filter-btn.active {
    background: rgba(124,110,255,0.15);
    border-color: rgba(124,110,255,0.5);
    color: #B8AEFF;
  }

  /* ── Loading skeleton ── */
  .skeleton-wrap {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .skeleton-card {
    height: 52px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 12px;
    overflow: hidden;
    position: relative;
  }
  .skeleton-card::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%);
    animation: shimmer 1.5s infinite;
  }
  @keyframes shimmer {
    from { transform: translateX(-100%); }
    to   { transform: translateX(100%); }
  }

  /* ── Empty state ── */
  .empty {
    text-align: center;
    padding: 40px 0 24px;
    color: #4A4A4A;
    font-size: 13px;
    line-height: 1.6;
  }
  .empty-icon {
    font-size: 28px;
    margin-bottom: 10px;
    opacity: 0.35;
  }

  /* ── Error banner ── */
  .error-banner {
    background: rgba(255,80,80,0.07);
    border: 1px solid rgba(255,80,80,0.18);
    border-radius: 10px;
    padding: 11px 14px;
    font-size: 13px;
    color: #FF8A8A;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  /* ── Divider ── */
  .divider {
    height: 1px;
    background: rgba(255,255,255,0.06);
    margin: 20px 0 16px;
  }
`;

function App() {
  const [tasks, setTasks]     = useState([]);
  const [filter, setFilter]   = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await API.get("/");
      setTasks(res.data);
    } catch {
      setError("Could not load tasks. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (task) => {
    try {
      const res = await API.post("/", task);
      setTasks((prev) => [...prev, res.data]);
    } catch {
      setError("Failed to add task.");
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch {
      setError("Failed to delete task.");
    }
  };

  const updateTask = async (id, updated) => {
    try {
      const res = await API.put(`/${id}`, updated);
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
    } catch {
      setError("Failed to update task.");
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const total = tasks.length;
  const done  = tasks.filter((t) => t.completed).length;
  const pct   = total === 0 ? 0 : Math.round((done / total) * 100);

  const subtitle =
    loading          ? ""
    : total === 0    ? "No tasks yet — add one below."
    : done === total ? "All done — great work! 🎉"
    : `${total - done} of ${total} remaining`;

  const visible = tasks.filter((t) =>
    filter === "active" ? !t.completed :
    filter === "done"   ?  t.completed : true
  );

  const emptyMessage =
    filter === "done"   ? "No completed tasks yet." :
    filter === "active" ? "All caught up — nothing active!" :
                          "Add your first task above.";

  return (
    <>
      <style>{STYLES}</style>
      <div className="app">

        {/* ── Header ── */}
        <div className="header">
          <p className="header-eyebrow">My workspace</p>
          <h1 className="header-title">Task Tracker</h1>
          <p className="header-subtitle">{subtitle}</p>

          {!loading && total > 0 && (
            <div className="progress-wrap">
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${pct}%` }} />
              </div>
              <span className="progress-label">{pct}%</span>
            </div>
          )}
        </div>

        {/* ── Glassmorphism panel ── */}
        <div className="panel">

          {/* Error banner */}
          {error && (
            <div className="error-banner">
              <span>⚠</span> {error}
            </div>
          )}

          {/* Add task form */}
          <TaskForm addTask={addTask} />

          {/* Divider + filters — only when tasks exist */}
          {!loading && total > 0 && (
            <>
              <div className="divider" />
              <div className="filters">
                {["all", "active", "done"].map((f) => (
                  <button
                    key={f}
                    className={`filter-btn${filter === f ? " active" : ""}`}
                    onClick={() => setFilter(f)}
                  >
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Task list / loading / empty */}
          {loading ? (
            <div className="skeleton-wrap">
              {[1, 2, 3].map((n) => <div key={n} className="skeleton-card" />)}
            </div>
          ) : visible.length === 0 ? (
            <div className="empty">
              <div className="empty-icon">✓</div>
              {emptyMessage}
            </div>
          ) : (
            <TaskList
              tasks={visible}
              deleteTask={deleteTask}
              updateTask={updateTask}
            />
          )}

        </div>
      </div>
    </>
  );
}

export default App;
