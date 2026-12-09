import { useContext, useState } from "react";
import { toast } from "react-toastify";
import { Sparkles } from "lucide-react";

import { createTask } from "../../services/taskService";
import { TaskContext } from "../../context/TaskContext";
import { parseNaturalTaskInput } from "../../utils/taskParser";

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

function QuickAddTask({ defaultGoalId = null }) {
  const [taskInput, setTaskInput] = useState("");
  const [category, setCategory] = useState("General");
  const [loading, setLoading] = useState(false);

  const { fetchTasks } = useContext(TaskContext);

  const preview = taskInput.trim()
    ? parseNaturalTaskInput(taskInput, category)
    : null;

  const handleAdd = async () => {
    if (!taskInput.trim()) {
      toast.warning("Please enter a task.");
      return;
    }

    const parsed = parseNaturalTaskInput(taskInput, category);
    if (!parsed.title) {
      toast.warning("Please include a task title.");
      return;
    }

    try {
      setLoading(true);
      await createTask({
        title: parsed.title,
        description: "",
        priority: parsed.priority,
        category: parsed.category,
        due_date: parsed.due_date || null,
        recurrence: parsed.recurrence,
        goal_id: defaultGoalId,
      });

      setTaskInput("");
      setCategory("General");
      await fetchTasks();
      toast.success("Task added successfully!");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to add task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold text-white">Quick Add Task</h2>
        <span className="flex items-center gap-1.5 text-xs text-slate-400">
          <Sparkles size={13} className="text-blue-400" />
          Try: <code className="rounded bg-slate-800 px-1.5 py-0.5 text-slate-300">Finish report tomorrow #Work !High @weekly</code>
        </span>
      </div>

      <div className="flex flex-col gap-3 md:flex-row">
        <input
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          placeholder="What needs to get done?"
          className="flex-1 rounded-xl border border-slate-700 bg-slate-800 p-3 text-sm text-white outline-none focus:border-blue-500"
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAdd();
          }}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <button
          onClick={handleAdd}
          disabled={loading}
          className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-50"
        >
          {loading ? "Adding..." : "Add Task"}
        </button>
      </div>

      {preview && (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span>Parsed:</span>
          <span className="rounded-md bg-slate-800 px-2 py-0.5 text-slate-200">
            {preview.category}
          </span>
          <span className="rounded-md bg-slate-800 px-2 py-0.5 text-slate-200">
            {preview.priority} priority
          </span>
          {preview.due_date && (
            <span className="rounded-md bg-blue-950/60 px-2 py-0.5 text-blue-300">
              Due {preview.due_date}
            </span>
          )}
          {preview.recurrence !== "none" && (
            <span className="rounded-md bg-purple-950/60 px-2 py-0.5 text-purple-300">
              Repeats {preview.recurrence}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default QuickAddTask;
