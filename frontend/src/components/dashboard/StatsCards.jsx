import { useContext } from "react";
import { motion } from "framer-motion";
import { Zap, ListTodo, Clock, CheckCircle2, Timer } from "lucide-react";
import { TaskContext } from "../../context/TaskContext";

function StatsCards() {
  const { tasks, stats } = useContext(TaskContext);

  const total = stats?.total_tasks ?? tasks.length;
  const completed = stats?.completed_tasks ?? tasks.filter((t) => t.completed).length;
  const pending = stats?.pending_tasks ?? total - completed;
  const momentumScore = stats?.momentum_score ?? 0;
  const focusMinutes = stats?.total_focus_minutes ?? 0;

  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  const cards = [
    {
      title: "Momentum Score",
      value: `${momentumScore}/100`,
      accent: "text-blue-400",
      icon: Zap,
      iconBg: "bg-blue-500/15 text-blue-400",
    },
    {
      title: "Total Tasks",
      value: total,
      accent: "text-white",
      icon: ListTodo,
      iconBg: "bg-slate-700/60 text-slate-300",
    },
    {
      title: "Pending",
      value: pending,
      accent: "text-amber-400",
      icon: Clock,
      iconBg: "bg-amber-500/15 text-amber-400",
    },
    {
      title: "Completed",
      value: completed,
      accent: "text-emerald-400",
      icon: CheckCircle2,
      iconBg: "bg-emerald-500/15 text-emerald-400",
    },
    {
      title: "Focus Logged",
      value: `${focusMinutes}m`,
      accent: "text-purple-400",
      icon: Timer,
      iconBg: "bg-purple-500/15 text-purple-400",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i * 0.04 }}
              whileHover={{ y: -2 }}
              className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-lg transition-colors hover:border-slate-700"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  {card.title}
                </h3>
                <div className={`rounded-lg p-2 ${card.iconBg}`}>
                  <Icon size={16} />
                </div>
              </div>
              <p className={`mt-3 text-3xl font-bold tabular-nums ${card.accent}`}>
                {card.value}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Overall Completion Bar */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-medium text-slate-300">Overall Completion</span>
          <span className="font-semibold tabular-nums text-blue-400">{progress}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default StatsCards;
