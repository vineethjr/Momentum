function FilterBar({ priorityFilter, setPriorityFilter }) {
  return (
    <div className="mb-6">
      <select
        value={priorityFilter}
        onChange={(e) => setPriorityFilter(e.target.value)}
        className="rounded-xl border border-slate-700 bg-slate-900 p-3 text-white focus:border-blue-500 focus:outline-none"
      >
        <option value="All">All Priorities</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>
    </div>
  );
}

export default FilterBar;