import { useCallback, useEffect, useMemo, useState } from "react";
import API from "../api";
import { useNotification } from "../context/NotificationContext";

/**
 * useTasks — encapsulates all task state, API calls, filtering & sorting.
 *
 * Returns:
 *   tasks        – raw array from server
 *   visible      – filtered + sorted array for rendering
 *   loading      – bool
 *   filter       – "all" | "active" | "done"
 *   setFilter    – setter
 *   sort         – "newest" | "oldest" | "alpha" | "alpha-desc"
 *   setSort      – setter
 *   addTask      – async (taskObj) => void
 *   deleteTask   – async (id) => void
 *   updateTask   – async (id, updates) => void
 *   stats        – { total, done, pct }
 */
export const useTasks = () => {
  const { notify } = useNotification();

  const [tasks,   setTasks]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter,  setFilter]  = useState("all");
  const [sort,    setSort]    = useState("newest");

  /* ── Fetch ── */
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const res = await API.get("/");
      setTasks(res.data);
    } catch {
      notify("Could not load tasks. Check your connection.", "error");
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  /* ── CRUD ── */
  const addTask = useCallback(async (task) => {
    try {
      const res = await API.post("/", task);
      setTasks((prev) => [res.data, ...prev]);
      notify("Task added!", "success");
    } catch {
      notify("Failed to add task.", "error");
    }
  }, [notify]);

  const deleteTask = useCallback(async (id) => {
    try {
      await API.delete(`/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      notify("Task deleted.", "info");
    } catch {
      notify("Failed to delete task.", "error");
    }
  }, [notify]);

  const updateTask = useCallback(async (id, updates) => {
    try {
      const res = await API.put(`/${id}`, updates);
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
      if ("completed" in updates)
        notify(updates.completed ? "Task completed! ✓" : "Task reopened.", "success");
      else
        notify("Task updated.", "success");
    } catch {
      notify("Failed to update task.", "error");
    }
  }, [notify]);

  /* ── Filter + Sort ── */
  const visible = useMemo(() => {
    let list = tasks.filter((t) =>
      filter === "active" ? !t.completed :
      filter === "done"   ?  t.completed : true
    );

    switch (sort) {
      case "oldest":    list = [...list].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)); break;
      case "alpha":     list = [...list].sort((a, b) => a.title.localeCompare(b.title)); break;
      case "alpha-desc":list = [...list].sort((a, b) => b.title.localeCompare(a.title)); break;
      case "newest":
      default:          list = [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); break;
    }
    return list;
  }, [tasks, filter, sort]);

  /* ── Stats ── */
  const stats = useMemo(() => {
    const total = tasks.length;
    const done  = tasks.filter((t) => t.completed).length;
    const pct   = total === 0 ? 0 : Math.round((done / total) * 100);
    return { total, done, pct };
  }, [tasks]);

  return {
    tasks, visible, loading,
    filter, setFilter,
    sort, setSort,
    addTask, deleteTask, updateTask,
    stats,
  };
};