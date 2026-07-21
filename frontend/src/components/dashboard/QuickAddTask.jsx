import { useState } from "react";

function QuickAddTask() {
  const [task, setTask] = useState("");

  const handleAdd = () => {
    if (!task.trim()) return;

    alert(`Task Added: ${task}`);
    setTask("");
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
        />

        <button
          onClick={handleAdd}
          className="rounded-xl bg-blue-600 px-6 hover:bg-blue-700"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default QuickAddTask;