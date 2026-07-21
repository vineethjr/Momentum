const tasks = [
  "Finish React project",
  "Prepare for placement",
  "Workout",
  "Read 20 pages",
];

function TaskList() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="mb-5 text-xl font-bold">
        Today's Tasks
      </h2>

      <div className="space-y-4">
        {tasks.map((task, index) => (
          <div
            key={index}
            className="flex items-center gap-3"
          >
            <input type="checkbox" />

            <p>{task}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskList;