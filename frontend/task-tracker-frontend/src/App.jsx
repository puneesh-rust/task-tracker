import { NotificationProvider } from "./context/NotificationContext";
import { useTasks } from "./hooks/useTasks";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import ProgressBar from "./components/ProgressBar";

const APP_TITLE = import.meta.env.VITE_APP_TITLE || "Task Tracker";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Inter', sans-serif;
    color: #F5F5F3;
    min-height: 100vh;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 64px 16px 96px;
    background: #0A0A0F;
    overflow-x: hidden;
  }

  /* ── Animated background orbs ── */
  body::before, body::after {
    content: '';
    position: fixed;
    border-radius: 50%;
    filter: blur(100px);
    pointer-events: none;
    z-index: 0;
  }
  body::before {
    width: 520px; height: 520px;
    background: radial-gradient(circle, rgba(124,110,255,0.18) 0%, transparent 70%);
    top: -120px; left: 50%;
    animation: floatA 12s ease-in-out infinite alternate;
  }
  body::after {
    width: 400px; height: 400px;
    background: radial-gradient(circle, rgba(80,60,200,0.12) 0%, transparent 70%);
    bottom: 0; right: 20%;
    animation: floatB 16s ease-in-out infinite alternate;
  }
  @keyframes floatA {
    from { transform: translateX(-60%) translateY(0px); }
    to   { transform: translateX(-40%) translateY(60px); }
  }
  @keyframes floatB {
    from { transform: translateY(0px) scale(1); }
    to   { transform: translateY(-80px) scale(1.2); }
  }

  /* ── Layout ── */
  .app {
    width: 100%;
    max-width: 500px;
    position: relative;
    z-index: 1;
  }

  /* ── Header ── */
  .header { margin-bottom: 36px; text-align: center; }
  .header-eyebrow {
    font-size: 11px; font-weight: 500;
    letter-spacing: 0.14em; text-transform: uppercase;
    color: #7C6EFF; margin-bottom: 10px;
  }
  .header-title {
    font-size: 36px; font-weight: 600;
    letter-spacing: -0.03em; color: #F5F5F3; line-height: 1.1;
  }
  .header-subtitle {
    font-size: 13px; color: #6A6A6A;
    margin-top: 6px; min-height: 20px;
  }

  /* ── Glassmorphism panel ── */
  .panel {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 20px;
    padding: 24px;
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
  }

  /* ── Divider ── */
  .divider {
    height: 1px;
    background: rgba(255,255,255,0.06);
    margin: 20px 0 16px;
  }

  /* ── Loading skeleton ── */
  .skeleton-wrap { display: flex; flex-direction: column; gap: 8px; }
  .skeleton-card {
    height: 52px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 12px;
    overflow: hidden; position: relative;
  }
  .skeleton-card::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%);
    animation: shimmer 1.5s infinite;
  }
  @keyframes shimmer {
    from { transform: translateX(-100%); }
    to   { transform: translateX(100%); }
  }

  /* ── Empty state ── */
  .empty {
    text-align: center; padding: 40px 0 24px;
    color: #4A4A4A; font-size: 13px; line-height: 1.6;
  }
  .empty-icon { font-size: 28px; margin-bottom: 10px; opacity: 0.35; }
`;

/* ── Inner component (needs useTasks which needs NotificationProvider) ── */
const TaskApp = () => {
  const {
    visible, loading,
    filter, setFilter,
    sort, setSort,
    addTask, deleteTask, updateTask,
    stats,
  } = useTasks();

  const { total, done, pct } = stats;

  const subtitle =
    loading          ? ""
    : total === 0    ? "No tasks yet — add one below."
    : done === total ? "All done — great work! 🎉"
    : `${total - done} of ${total} remaining`;

  const emptyMessage =
    filter === "done"   ? "No completed tasks yet." :
    filter === "active" ? "All caught up — nothing active!" :
                          "Add your first task above.";

  return (
    <>
      <style>{STYLES}</style>
      <div className="app">

        {/* Header */}
        <div className="header">
          <p className="header-eyebrow">My workspace</p>
          <h1 className="header-title">{APP_TITLE}</h1>
          <p className="header-subtitle">{subtitle}</p>
          {!loading && total > 0 && <ProgressBar pct={pct} />}
        </div>

        {/* Panel */}
        <div className="panel">
          <TaskForm addTask={addTask} />

          {!loading && total > 0 && (
            <>
              <div className="divider" />
              <FilterBar
                filter={filter} setFilter={setFilter}
                sort={sort}     setSort={setSort}
              />
            </>
          )}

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
};

/* ── Root export wraps everything in NotificationProvider ── */
const App = () => (
  <NotificationProvider>
    <TaskApp />
  </NotificationProvider>
);

export default App;
