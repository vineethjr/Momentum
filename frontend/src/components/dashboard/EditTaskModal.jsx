import { useState, useEffect } from "react";

function EditTaskModal({ task, onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || "");
      setPriority(task.priority);
      setCompleted(task.completed);
    }
  }, [task]);

  const handleSubmit = () => {
    onSave({
      ...task,
      title,
      description,
      priority,
      completed,
    });
  };

  if (!task) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60">
      <div className="w-[450px] rounded-xl bg-slate-900 p-6">
        <h2 className="mb-5 text-xl font-bold text-white">
          Edit Task
        </h2>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mb-4 w-full rounded-lg bg-slate-800 p-3 text-white"
          placeholder="Title"
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="mb-4 w-full rounded-lg bg-slate-800 p-3 text-white"
          placeholder="Description"
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="mb-4 w-full rounded-lg bg-slate-800 p-3 text-white"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <label className="mb-5 flex items-center gap-2 text-white">
          <input
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
          />
          Completed
        </label>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-lg bg-gray-600 px-5 py-2 text-white"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="rounded-lg bg-blue-600 px-5 py-2 text-white"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditTaskModal;