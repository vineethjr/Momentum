import { useContext, useState } from "react";
import { toast } from "react-toastify";

import { createTask } from "../../services/taskService";
import { TaskContext } from "../../context/TaskContext";

const categories = [
  "General",
  "Study",
  "Work",
  "Personal",
  "Fitness",
  "Finance",
  "Shopping",
  "Goals",
];

function QuickAddTask() {
  const [task, setTask] = useState("");
  const [category, setCategory] = useState("General");
  const [loading, setLoading] = useState(false);

  const { fetchTasks } = useContext(TaskContext);

  const handleAdd = async () => {
    if (!task.trim()) {
      toast.warning("Please enter a task.");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      await createTask(token, {
        title: task,
        description: "",
        priority: "Medium",
        category: category,
        due_date: "",
      });

      setTask("");
      setCategory("General");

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
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
      <h2 className="mb-5 text-xl font-bold text-white">
        Quick Add Task
      </h2>

      <div className="flex flex-col gap-4 md:flex-row">
        {/* Task Title */}
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task..."
          className="flex-1 rounded-xl bg-slate-800 p-3 text-white outline-none"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleAdd();
            }
          }}
        />

        {/* Category */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl bg-slate-800 px-4 py-3 text-white outline-none"
        >
          {categories.map((cat) => (
            <option
              key={cat}
              value={cat}
            >
              {cat}
            </option>
          ))}
        </select>

        {/* Add Button */}
        <button
          onClick={handleAdd}
          disabled={loading}
          className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Adding..." : "Add Task"}
        </button>
      </div>
    </div>
  );
}

export default QuickAddTask;