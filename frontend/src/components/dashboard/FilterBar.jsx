import { RotateCcw } from "lucide-react";

function FilterBar({
  priorityFilter,
  setPriorityFilter,
  categoryFilter,
  setCategoryFilter,
}) {
  const hasFilters = priorityFilter !== "All" || categoryFilter !== "All";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        value={priorityFilter}
        onChange={(e) => setPriorityFilter(e.target.value)}
        className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none transition focus:border-blue-500"
      >
        <option value="All">All Priorities</option>
        <option value="High">High Priority</option>
        <option value="Medium">Medium Priority</option>
        <option value="Low">Low Priority</option>
      </select>

      <select
        value={categoryFilter}
        onChange={(e) => setCategoryFilter(e.target.value)}
        className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none transition focus:border-blue-500"
      >
        <option value="All">All Categories</option>
        <option value="General">General</option>
        <option value="Study">Study</option>
        <option value="Work">Work</option>
        <option value="Personal">Personal</option>
        <option value="Fitness">Fitness</option>
        <option value="Finance">Finance</option>
        <option value="Shopping">Shopping</option>
        <option value="Goals">Goals</option>
      </select>

      {hasFilters && (
        <button
          onClick={() => {
            setPriorityFilter("All");
            setCategoryFilter("All");
          }}
          className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/70 px-3 py-2.5 text-xs font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
        >
          <RotateCcw size={13} />
          Reset
        </button>
      )}
    </div>
  );
}

export default FilterBar;
