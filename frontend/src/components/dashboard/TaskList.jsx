import { useContext, useState } from "react";
import { TaskContext } from "../../context/TaskContext";
import { deleteTask, updateTask } from "../../services/taskService";
import EditTaskModal from "./EditTaskModal";
import { toast } from "react-toastify";
function TaskList({ tasks, loading }) {
  const { fetchTasks } = useContext(TaskContext);
  const [editingTask, setEditingTask] = useState(null);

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

    console.log("Deleting task...");

    const res = await deleteTask(token, id);

    console.log("Delete Response:", res);

    console.log("Fetching tasks...");
    await fetchTasks();

    console.log("Tasks fetched successfully.");

    toast.success("Task deleted successfully!");
  } catch (err) {
    console.error("Delete Error:", err);

    if (err.response) {
      console.log("Status:", err.response.status);
      console.log("Data:", err.response.data);
    } else {
      console.log(err.message);
    }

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
        completed: updatedTask.completed,
        due_date: updatedTask.due_date,
      });

      setEditingTask(null);

      await fetchTasks();
      toast.success("Task updated successfully!");
    } catch (err) {
  console.error("Update Error:", err);

  if (err.response) {
    console.log("Status:", err.response.status);
    console.log("Data:", err.response.data);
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
                className="rounded-lg border border-slate-700 p-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-white">
                    {task.title}
                  </h3>

                  <span
                    className={`text-sm ${
                      task.completed
                        ? "text-green-400"
                        : "text-yellow-400"
                    }`}
                  >
                    {task.completed ? "Completed" : "Pending"}
                  </span>
                </div>

                <p className="mt-2 text-sm text-slate-400">
                  {task.description || "No description"}
                </p>

                <div className="mt-3 flex justify-between text-xs text-slate-500">
                  <span>Priority: {task.priority}</span>
                  <span>
                    {task.due_date || "No Due Date"}
                  </span>
                </div>

                <div className="mt-4 flex gap-3">
                  <button
                    onClick={() => setEditingTask(task)}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white transition hover:bg-blue-700"
                  >
                    ✏️ Edit
                  </button>

                  <button
                    onClick={() => handleDelete(task.id)}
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