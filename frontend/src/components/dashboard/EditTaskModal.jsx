import { useState, useEffect, useContext } from "react";
import { Plus, Trash2, X } from "lucide-react";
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

function EditTaskModal({ task, onClose, onSave }) {
  const { goals } = useContext(TaskContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("General");
  const [status, setStatus] = useState("todo");
  const [dueDate, setDueDate] = useState("");
  const [recurrence, setRecurrence] = useState("none");
  const [goalId, setGoalId] = useState("");
  const [subtasks, setSubtasks] = useState([]);
  const [newSubtask, setNewSubtask] = useState("");

  useEffect(() => {
    if (task) {
      setTitle(task.title || "");
      setDescription(task.description || "");
      setPriority(task.priority || "Medium");
      setCategory(task.category || "General");
      setStatus(task.completed ? "completed" : task.status || "todo");
      setDueDate(task.due_date || "");
      setRecurrence(task.recurrence || "none");
      setGoalId(task.goal_id ? String(task.goal_id) : "");
      setSubtasks(Array.isArray(task.subtasks) ? task.subtasks : []);
    }
  }, [task]);

  if (!task) return null;

  const addSubtask = () => {
    if (!newSubtask.trim()) return;
    setSubtasks((prev) => [
      ...prev,
      { id: Date.now(), title: newSubtask.trim(), done: false },
    ]);
    setNewSubtask("");
  };

  const toggleSubtask = (id) => {
    setSubtasks((prev) =>
      prev.map((s) => (s.id === id ? { ...s, done: !s.done } : s))
    );
  };

  const removeSubtask = (id) => {
    setSubtasks((prev) => prev.filter((s) => s.id !== id));
  };

  const handleSubmit = () => {
    if (!title.trim()) return;
    onSave({
      ...task,
      title: title.trim(),
      description,
      priority,
      category,
      status,
      completed: status === "completed",
      due_date: dueDate || null,
      recurrence,
      goal_id: goalId ? Number(goalId) : null,
      subtasks,
    });
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Edit Task</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <label className="mb-1 block text-xs font-medium text-slate-400">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task Title"
          className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-sm text-white outline-none focus:border-blue-500"
        />

        <label className="mb-1 block text-xs font-medium text-slate-400">Description</label>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Notes or details..."
          className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-sm text-white outline-none focus:border-blue-500"
        />

        <div className="mb-4 grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-400">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-sm text-white outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-400">Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-sm text-white outline-none"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-400">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-sm text-white outline-none"
            >
              <option value="todo">To Do</option>
              <option value="progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-400">Due Date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-sm text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-400">Repeat</label>
            <select
              value={recurrence}
              onChange={(e) => setRecurrence(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-sm text-white outline-none"
            >
              <option value="none">No Repeat</option>
              <option value="daily">Daily</option>
              <option value="weekdays">Weekdays</option>
              <option value="weekly">Weekly</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-400">Linked Goal</label>
            <select
              value={goalId}
              onChange={(e) => setGoalId(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-sm text-white outline-none"
            >
              <option value="">None</option>
              {goals.map((g) => (
                <option key={g.id} value={g.id}>{g.title}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Subtasks */}
        <div className="mb-5 rounded-xl border border-slate-800 bg-slate-950/60 p-3">
          <label className="mb-2 block text-xs font-medium text-slate-400">
            Subtasks ({subtasks.filter((s) => s.done).length}/{subtasks.length})
          </label>
          <div className="mb-2 flex gap-2">
            <input
              value={newSubtask}
              onChange={(e) => setNewSubtask(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addSubtask();
                }
              }}
              placeholder="Add a step..."
              className="flex-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-white outline-none"
            />
            <button
              type="button"
              onClick={addSubtask}
              className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-500"
            >
              <Plus size={14} />
            </button>
          </div>

          <div className="space-y-1.5">
            {subtasks.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between rounded-lg bg-slate-800/70 px-3 py-1.5 text-xs"
              >
                <label className="flex cursor-pointer items-center gap-2 text-slate-200">
                  <input
                    type="checkbox"
                    checked={!!s.done}
                    onChange={() => toggleSubtask(s.id)}
                    className="rounded accent-blue-500"
                  />
                  <span className={s.done ? "line-through text-slate-500" : ""}>
                    {s.title}
                  </span>
                </label>
                <button
                  type="button"
                  onClick={() => removeSubtask(s.id)}
                  className="text-slate-400 hover:text-red-400"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-xl bg-slate-800 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-700"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-500"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditTaskModal;
