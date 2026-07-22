import { createContext, useEffect, useState } from "react";
import { getTasks } from "../services/taskService";

export const TaskContext = createContext();

function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) return;

      const res = await getTasks(token);

      setTasks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        setTasks,
        loading,
        fetchTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export default TaskProvider;