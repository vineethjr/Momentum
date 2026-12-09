import { useContext, useState } from "react";
import { toast } from "react-toastify";
import { CheckCircle2, Circle, Pencil, Trash2, Timer, Repeat, Calendar } from "lucide-react";

import { TaskContext } from "../../context/TaskContext";
import { deleteTask, updateTask } from "../../services/taskService";
import EditTaskModal from "./EditTaskModal";

function TaskList({ tasks, loading, title = "Tasks" }) {
  const { fetchTasks, startFocusOnTask } = useContext(TaskContext);
  const [editingTask, setEditingTask] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const getCategoryColor = (category) => {
    switch (category) {
      case "Study": return "bg-blue-600/20 text-blue-300 border-blue-500/30";
      case "Work": return "bg-purple-600/20 text-purple-300 border-purple-500/30";
      case "Personal": return "bg-green-600/20 text-green-300 border-green-500/30";
      case "Fitness": return "bg-orange-600/20 text-orange-300 border-orange-500/30";
      case "Finance": return "bg-emerald-600/20 text-emerald-300 border-emerald-500/30";
      case "Shopping": return "bg-pink-600/20 text-pink-300 border-pink-500/30";
      case "Goals": return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      default: return "bg-slate-700/60 text-slate-300 border-slate-600";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High": return "bg-red-500/20 text-red-300 border-red-500/30";
      case "Medium": return "bg-amber-500/20 text-amber-300 border-amber-500/30";
      case "Low": return "bg-emerald-500/20 text-emerald-300 border-emerald-500/30";
      default: return "bg-slate-700 text-slate-300 border-slate-600";
    }
  };

  const handleToggle = async (task) => {
    try {
      const res = await updateTask(task.id, { completed: !task.completed });
      await fetchTasks();
      if (res.data?.spawned_task) {
        toast.info(`Next recurring task scheduled for ${res.data.spawned_task.due_date}`);
      } else {
        toast.success(!task.completed ? "Task completed!" : "Task reopened");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update task");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setConfirmDeleteId(null);
      await fetchTasks();
      toast.success("Task deleted");
    } catch {
      toast.error("Failed to delete task");
    }
  };

  const handleUpdate = async (updatedTask) => {
    try {
      await updateTask(updatedTask.id, {
        title: updatedTask.title,
        description: updatedTask.description,
        priority: updatedTask.priority,
        category: updatedTask.category,
        status: updatedTask.status,
        completed: updatedTask.completed,
        due_date: updatedTask.due_date,
        recurrence: updatedTask.recurrence,
        goal_id: updatedTask.goal_id,
        subtasks: updatedTask.subtasks,
      });
      setEditingTask(null);
      await fetchTasks();
      toast.success("Task updated!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update task");
    }
  };

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
        <h2 className="mb-4 text-xl font-semibold text-white">{title}</h2>
        <p className="text-sm text-slate-400">Loading tasks...</p>
      </div>
    );
  }

  return (
    <>
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">{title}</h2>
          <span className="text-xs text-slate-400">{tasks.length} tasks</span>
        </div>

        {tasks.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-400">
            No tasks match your filters.
          </p>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => {
              const subtasks = Array.isArray(task.subtasks) ? task.subtasks : [];
              const doneSubs = subtasks.filter((s) => s.done).length;

              return (
                <div
                  key={task.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-slate-800 bg-slate-800/50 p-4 transition hover:border-slate-600 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => handleToggle(task)}
                      className="mt-0.5 text-slate-400 transition hover:text-emerald-400"
                      title={task.completed ? "Mark incomplete" : "Mark complete"}
                    >
                      {task.completed ? (
                        <CheckCircle2 size={20} className="text-emerald-400" />
                      ) : (
                        <Circle size={20} />
                      )}
                    </button>

                    <div>
                      <h3
                        className={`text-base font-semibold ${
                          task.completed ? "line-through text-slate-500" : "text-white"
                        }`}
                      >
                        {task.title}
                      </h3>

                      {task.description && (
                        <p className="mt-1 text-xs text-slate-400">{task.description}</p>
                      )}

                      <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                        <span className={`rounded-full border px-2.5 py-0.5 font-medium ${getCategoryColor(task.category)}`}>
                          {task.category || "General"}
                        </span>
                        <span className={`rounded-full border px-2.5 py-0.5 font-medium ${getPriorityColor(task.priority)}`}>
                          {task.priority}
                        </span>
                        {task.due_date && (
                          <span className="flex items-center gap-1 text-slate-400">
                            <Calendar size={12} /> {task.due_date}
                          </span>
                        )}
                        {task.recurrence && task.recurrence !== "none" && (
                          <span className="flex items-center gap-1 text-purple-300">
                            <Repeat size={12} /> {task.recurrence}
                          </span>
                        )}
                        {subtasks.length > 0 && (
                          <span className="rounded bg-slate-700/70 px-2 py-0.5 text-slate-300">
                            {doneSubs}/{subtasks.length} steps
                          </span>
                        )}
                        {task.focus_minutes > 0 && (
                          <span className="flex items-center gap-1 text-blue-300">
                            <Timer size={12} /> {task.focus_minutes}m
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    {!task.completed && (
                      <button
                        onClick={() => startFocusOnTask(task)}
                        className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1.5 text-xs font-medium text-blue-300 hover:bg-blue-500/20"
                        title="Start Focus Timer on this task"
                      >
                        Focus
                      </button>
                    )}

                    <button
                      onClick={() => setEditingTask(task)}
                      className="rounded-lg bg-slate-700/70 p-2 text-slate-300 hover:bg-slate-700 hover:text-white"
                      title="Edit task"
                    >
                      <Pencil size={15} />
                    </button>

                    {confirmDeleteId === task.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleDelete(task.id)}
                          className="rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-red-500"
                        >
                          Confirm
                        </button>
                        <button
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-lg bg-slate-700 px-2 py-1.5 text-xs text-slate-300"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setConfirmDeleteId(task.id)}
                        className="rounded-lg bg-red-500/10 p-2 text-red-400 hover:bg-red-500/20"
                        title="Delete task"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <EditTaskModal
        task={editingTask}
        onClose={() => setEditingTask(null)}
        onSave={handleUpdate}
      />
    </>
  );
}

export default TaskList;
