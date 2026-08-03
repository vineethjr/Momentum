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
  // Completed vs Pending
  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.length - completed;

  const statusData = [
    {
      name: "Completed",
      value: completed,
    },
    {
      name: "Pending",
      value: pending,
    },
  ];

  const STATUS_COLORS = [
    "#22c55e",
    "#facc15",
  ];

  // Category Analytics
  const categoryCount = {};

  tasks.forEach((task) => {
    const category = task.category || "General";

    categoryCount[category] =
      (categoryCount[category] || 0) + 1;
  });

  const categoryData = Object.keys(categoryCount).map(
    (category) => ({
      category,
      tasks: categoryCount[category],
    })
  );

  return (
    <div className="rounded-xl bg-slate-900 p-6 shadow-lg">
      <h2 className="mb-6 text-xl font-semibold text-white">
        Task Analytics
      </h2>

      <div className="grid gap-8 lg:grid-cols-2">

        {/* Pie Chart */}
        <div className="h-72">
          <h3 className="mb-4 text-center text-white font-semibold">
            Completed vs Pending
          </h3>

          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                outerRadius={90}
                label
              >
                {statusData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={STATUS_COLORS[index]}
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Category Chart */}
        <div className="h-72">
          <h3 className="mb-4 text-center text-white font-semibold">
            Tasks by Category
          </h3>

          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <BarChart data={categoryData}>
              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis dataKey="category" />

              <YAxis allowDecimals={false} />

              <Tooltip />

              <Bar
                dataKey="tasks"
                fill="#3b82f6"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}

export default TaskAnalytics;