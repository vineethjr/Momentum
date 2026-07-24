import { createContext, useContext, useEffect, useState } from "react";
import { getTasks } from "../services/taskService";
import { AuthContext } from "./AuthContext";

export const TaskContext = createContext();

function TaskProvider({ children }) {
  const { token } = useContext(AuthContext);

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    if (!token) {
      setTasks([]);
      return;
    }

    try {
      setLoading(true);

      const res = await getTasks(token);

      setTasks(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error fetching tasks:", err);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [token]);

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