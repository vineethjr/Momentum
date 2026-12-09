import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

function TaskAnalytics({ tasks }) {
  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.length - completed;

  const statusData = [
    { name: "Completed", value: completed },
    { name: "Pending", value: pending },
  ];
  const STATUS_COLORS = ["#22c55e", "#facc15"];

  const categoryCount = {};
  const focusByCategory = {};
  tasks.forEach((task) => {
    const cat = task.category || "General";
    categoryCount[cat] = (categoryCount[cat] || 0) + 1;
    focusByCategory[cat] = (focusByCategory[cat] || 0) + (task.focus_minutes || 0);
  });

  const categoryData = Object.keys(categoryCount).map((category) => ({
    category,
    tasks: categoryCount[category],
    focus: focusByCategory[category],
  }));

  const priorityData = ["High", "Medium", "Low"].map((p) => ({
    priority: p,
    count: tasks.filter((t) => t.priority === p).length,
  }));

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
      <h2 className="mb-6 text-xl font-semibold text-white">Task Analytics</h2>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Completed vs Pending */}
        <div className="h-72">
          <h3 className="mb-3 text-center text-sm font-semibold text-slate-300">
            Completed vs Pending
          </h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={statusData} dataKey="value" outerRadius={85} label>
                {statusData.map((_, index) => (
                  <Cell key={index} fill={STATUS_COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Tasks by Category */}
        <div className="h-72">
          <h3 className="mb-3 text-center text-sm font-semibold text-slate-300">
            Tasks by Category
          </h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="category" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="tasks" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Tasks by Priority */}
        <div className="h-72">
          <h3 className="mb-3 text-center text-sm font-semibold text-slate-300">
            Tasks by Priority
          </h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={priorityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="priority" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#a855f7" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default TaskAnalytics;
