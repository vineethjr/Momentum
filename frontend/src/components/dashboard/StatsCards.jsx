import { useContext } from "react";
import { TaskContext } from "../../context/TaskContext";

function StatsCards() {
  const { tasks } = useContext(TaskContext);

  const total = tasks.length;

  const completed = tasks.filter(
    (t) => t.completed
  ).length;

  const pending = total - completed;

  const highPriority = tasks.filter(
    (t) => t.priority === "High"
  ).length;

  const today = new Date().toISOString().split("T")[0];

  const dueToday = tasks.filter(
    (t) => t.due_date === today
  ).length;

  const progress =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  const cards = [
    {
      title: "Total Tasks",
      value: total,
      color: "bg-blue-600",
      icon: "📋",
    },
    {
      title: "Pending",
      value: pending,
      color: "bg-yellow-500",
      icon: "⏳",
    },
    {
      title: "Completed",
      value: completed,
      color: "bg-green-600",
      icon: "✅",
    },
    {
      title: "High Priority",
      value: highPriority,
      color: "bg-red-600",
      icon: "🔥",
    },
    {
      title: "Due Today",
      value: dueToday,
      color: "bg-purple-600",
      icon: "📅",
    },
  ];

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-xl bg-slate-900 p-6 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-slate-400">
                {card.title}
              </h3>

              <span className="text-2xl">
                {card.icon}
              </span>
            </div>

            <h1 className="mt-4 text-4xl font-bold text-white">
              {card.value}
            </h1>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl bg-slate-900 p-6">
        <div className="mb-2 flex justify-between">
          <span className="text-slate-300">
            Completion Progress
          </span>

          <span className="text-white">
            {progress}%
          </span>
        </div>

        <div className="h-3 rounded-full bg-slate-700">
          <div
            className="h-3 rounded-full bg-green-500 transition-all duration-700"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>
      </div>
    </>
  );
}

export default StatsCards;