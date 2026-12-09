import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getTasks } from "../services/taskService";
import { getGoals } from "../services/goalService";
import { getDashboardStats } from "../services/dashboardService";
import { AuthContext } from "./AuthContext";

export const TaskContext = createContext();

function TaskProvider({ children }) {
  const { token } = useContext(AuthContext);

  const [tasks, setTasks] = useState([]);
  const [goals, setGoals] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [focusTask, setFocusTask] = useState(null);
  const [focusOpen, setFocusOpen] = useState(false);

  const fetchTasks = useCallback(async () => {
    if (!token) {
      setTasks([]);
      setGoals([]);
      setStats(null);
      return;
    }

    try {
      setLoading(true);
      const [tasksRes, goalsRes, statsRes] = await Promise.all([
        getTasks(),
        getGoals().catch(() => ({ data: [] })),
        getDashboardStats().catch(() => ({ data: null })),
      ]);

      setTasks(Array.isArray(tasksRes.data) ? tasksRes.data : []);
      setGoals(Array.isArray(goalsRes.data) ? goalsRes.data : []);
      setStats(statsRes.data || null);
    } catch (err) {
      console.error("Error fetching workspace data:", err);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, [token]);

  const startFocusOnTask = useCallback((task) => {
    setFocusTask(task || null);
    setFocusOpen(true);
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        setTasks,
        goals,
        setGoals,
        stats,
        loading,
        fetchTasks,
        focusTask,
        setFocusTask,
        focusOpen,
        setFocusOpen,
        startFocusOnTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export default TaskProvider;
