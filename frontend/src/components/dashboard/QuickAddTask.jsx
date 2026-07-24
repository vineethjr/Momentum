import { useContext, useState } from "react";
import { toast } from "react-toastify";

import { createTask } from "../../services/taskService";
import { TaskContext } from "../../context/TaskContext";

function QuickAddTask() {
  const [task, setTask] = useState("");
  const [loading, setLoading] = useState(false);

  const { fetchTasks } = useContext(TaskContext);

  const handleAdd = async () => {
    if (!task.trim()) return;

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      await createTask(token, {
        title: task,
        description: "",
        priority: "Medium",
        due_date: "",
      });

      setTask("");

      // Refresh tasks
      await fetchTasks();

      toast.success("✅ Task added successfully!");
    } catch (err) {
      console.error(err);

      toast.error("❌ Failed to add task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="mb-4 text-xl font-bold">
        Quick Add Task
      </h2>

      <div className="flex gap-3">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task..."
          className="flex-1 rounded-xl bg-slate-800 p-3 outline-none"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleAdd();
            }
          }}
        />

        <button
          onClick={handleAdd}
          disabled={loading}
          className="rounded-xl bg-blue-600 px-6 transition hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Adding..." : "Add"}
        </button>
      </div>
    </div>
  );
}

export default QuickAddTask;