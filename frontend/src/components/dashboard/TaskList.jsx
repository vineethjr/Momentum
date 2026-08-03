import { useContext, useState } from "react";
import { toast } from "react-toastify";

import { TaskContext } from "../../context/TaskContext";
import { deleteTask, updateTask } from "../../services/taskService";
import EditTaskModal from "./EditTaskModal";

function TaskList({ tasks, loading }) {
  const { fetchTasks } = useContext(TaskContext);
  const [editingTask, setEditingTask] = useState(null);

  // Category Badge Colors
  const getCategoryColor = (category) => {
    switch (category) {
      case "Study":
        return "bg-blue-600";
      case "Work":
        return "bg-purple-600";
      case "Personal":
        return "bg-green-600";
      case "Fitness":
        return "bg-orange-600";
      case "Finance":
        return "bg-emerald-600";
      case "Shopping":
        return "bg-pink-600";
      case "Goals":
        return "bg-yellow-500 text-black";
      default:
        return "bg-slate-600";
    }
  };

  // Priority Badge Colors
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-600";
      case "Medium":
        return "bg-yellow-500 text-black";
      case "Low":
        return "bg-green-600";
      default:
        return "bg-slate-600";
    }
  };

  if (loading) {
    return (
      <div className="rounded-xl bg-slate-900 p-6 shadow-lg">
        <h2 className="mb-4 text-xl font-semibold text-white">
          Today's Tasks
        </h2>

        <p className="text-slate-400">
          Loading tasks...
        </p>
      </div>
    );
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await deleteTask(token, id);

      await fetchTasks();

      toast.success("🗑 Task deleted successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete task.");
    }
  };

  const handleUpdate = async (updatedTask) => {
    try {
      const token = localStorage.getItem("token");

      await updateTask(token, updatedTask.id, {
        title: updatedTask.title,
        description: updatedTask.description,
        priority: updatedTask.priority,
        category: updatedTask.category,
        completed: updatedTask.completed,
        due_date: updatedTask.due_date,
      });

      setEditingTask(null);

      await fetchTasks();

      toast.success("Task updated successfully!");
    } catch (err) {
      console.error(err);

      if (err.response) {
        alert(JSON.stringify(err.response.data));
      } else {
        alert(err.message);
      }
    }
  };

  return (
    <>
      <div className="rounded-xl bg-slate-900 p-6 shadow-lg">
        <h2 className="mb-4 text-xl font-semibold text-white">
          Today's Tasks
        </h2>

        {tasks.length === 0 ? (
          <p className="text-slate-400">
            No tasks available.
          </p>
        ) : (
          <div className="space-y-4">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="rounded-xl border border-slate-700 bg-slate-800 p-5 transition hover:border-blue-500"
              >
                {/* Title & Status */}
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">
                    {task.title}
                  </h3>

                  <span
                    className={`text-sm font-semibold ${
                      task.completed
                        ? "text-green-400"
                        : "text-yellow-400"
                    }`}
                  >
                    {task.completed
                      ? "Completed"
                      : "Pending"}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-3 text-sm text-slate-400">
                  {task.description ||
                    "No description available."}
                </p>

                {/* Category, Priority & Due Date */}
                <div className="mt-4 flex flex-wrap items-center gap-3">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold text-white ${getCategoryColor(
                      task.category
                    )}`}
                  >
                    {task.category || "General"}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getPriorityColor(
                      task.priority
                    )}`}
                  >
                    {task.priority}
                  </span>

                  <span className="text-xs text-slate-400">
                    📅{" "}
                    {task.due_date ||
                      "No Due Date"}
                  </span>

                </div>

                {/* Buttons */}
                <div className="mt-5 flex gap-3">
                  <button
                    onClick={() =>
                      setEditingTask(task)
                    }
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white transition hover:bg-blue-700"
                  >
                    ✏️ Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(task.id)
                    }
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white transition hover:bg-red-700"
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))}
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