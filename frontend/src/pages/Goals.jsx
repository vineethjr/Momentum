import { useContext, useState } from "react";
import { Plus, Trash2, Target, Calendar } from "lucide-react";
import { toast } from "react-toastify";

import MainLayout from "../components/layout/MainLayout";
import { TaskContext } from "../context/TaskContext";
import { createGoal, deleteGoal } from "../services/goalService";

const categories = ["Goals", "Work", "Study", "Personal", "Fitness", "Finance"];

function Goals() {
  const { goals, tasks, fetchTasks } = useContext(TaskContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Goals");
  const [targetDate, setTargetDate] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.warning("Please enter a goal title");
      return;
    }
    try {
      setSubmitting(true);
      await createGoal({
        title: title.trim(),
        description: description.trim(),
        category,
        target_date: targetDate || null,
      });
      setTitle("");
      setDescription("");
      setTargetDate("");
      await fetchTasks();
      toast.success("Goal created!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create goal");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteGoal(id);
      await fetchTasks();
      toast.success("Goal deleted");
    } catch {
      toast.error("Failed to delete goal");
    }
  };

  return (
    <MainLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white">Goals & Milestones</h1>
        <p className="text-sm text-slate-400">
          Link tasks to long-term goals to track automatic milestone progress.
        </p>
      </div>

      {/* Create Goal Form */}
      <form
        onSubmit={handleCreate}
        className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg"
      >
        <h2 className="mb-4 text-lg font-semibold text-white">New Goal</h2>
        <div className="grid gap-3 md:grid-cols-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Goal title (e.g. Launch Portfolio)"
            className="rounded-xl border border-slate-700 bg-slate-800 p-3 text-sm text-white outline-none focus:border-blue-500 md:col-span-2"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800 p-3 text-sm text-white outline-none"
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <input
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800 p-3 text-sm text-white outline-none"
          />
        </div>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional description or success criteria..."
            className="flex-1 rounded-xl border border-slate-700 bg-slate-800 p-3 text-sm text-white outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-50"
          >
            <Plus size={16} />
            {submitting ? "Creating..." : "Create Goal"}
          </button>
        </div>
      </form>

      {/* Goals Grid */}
      {goals.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center text-sm text-slate-400">
          No goals yet. Create your first goal above, then link tasks to it from the Edit Task modal.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {goals.map((goal) => {
            const linkedTasks = tasks.filter((t) => t.goal_id === goal.id);
            return (
              <div
                key={goal.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Target size={18} className="text-blue-400" />
                      <h3 className="text-lg font-bold text-white">{goal.title}</h3>
                    </div>
                    <button
                      onClick={() => handleDelete(goal.id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-red-500/10 hover:text-red-400"
                      title="Delete goal"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  {goal.description && (
                    <p className="mt-2 text-xs text-slate-400">{goal.description}</p>
                  )}

                  <div className="mt-3 flex items-center gap-2 text-xs">
                    <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-slate-300">
                      {goal.category}
                    </span>
                    {goal.target_date && (
                      <span className="flex items-center gap-1 text-slate-400">
                        <Calendar size={12} /> Target: {goal.target_date}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                      {goal.completed_tasks}/{goal.total_tasks} tasks completed
                    </span>
                    <span className="font-semibold text-blue-400">{goal.progress}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all"
                      style={{ width: `${goal.progress}%` }}
                    />
                  </div>

                  {linkedTasks.length > 0 && (
                    <ul className="mt-3 space-y-1 border-t border-slate-800 pt-3 text-xs text-slate-300">
                      {linkedTasks.slice(0, 3).map((t) => (
                        <li key={t.id} className={t.completed ? "line-through text-slate-500" : ""}>
                          • {t.title}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </MainLayout>
  );
}

export default Goals;
