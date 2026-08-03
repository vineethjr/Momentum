function FilterBar({
  priorityFilter,
  setPriorityFilter,
  categoryFilter,
  setCategoryFilter,
}) {
  return (
    <div className="mb-6 flex flex-wrap gap-4">

      {/* Priority Filter */}
      <select
        value={priorityFilter}
        onChange={(e) =>
          setPriorityFilter(e.target.value)
        }
        className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
      >
        <option value="All">All Priorities</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      {/* Category Filter */}
      <select
        value={categoryFilter}
        onChange={(e) =>
          setCategoryFilter(e.target.value)
        }
        className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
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

    </div>
  );
}

export default FilterBar;