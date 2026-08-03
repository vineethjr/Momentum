function KanbanCard({ task }) {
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

  return (
    <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      {/* Title */}
      <h3 className="text-lg font-semibold text-slate-800">
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p className="mt-2 text-sm text-slate-600">
          {task.description}
        </p>
      )}

      {/* Category & Priority */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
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
      </div>

      {/* Due Date */}
      <div className="mt-4 text-xs text-slate-500">
        📅 {task.due_date || "No Due Date"}
      </div>
    </div>
  );
}

export default KanbanCard;