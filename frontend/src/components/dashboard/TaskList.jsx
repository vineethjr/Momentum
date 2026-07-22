function TaskList({ tasks, loading }) {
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

  return (
    <div className="rounded-xl bg-slate-900 p-6 shadow-lg">
      <h2 className="mb-4 text-xl font-semibold text-white">
        Today's Tasks
      </h2>

      {tasks.length === 0 ? (
        <p className="text-slate-400">
          No tasks available.
        </p>
      ) : (
        <div className="space-y-3">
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

                <span>{task.due_date || "No Due Date"}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskList;