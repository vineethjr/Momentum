import { useContext } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Target } from "lucide-react";

import MainLayout from "../components/layout/MainLayout";
import TaskList from "../components/dashboard/TaskList";
import QuickAddTask from "../components/dashboard/QuickAddTask";
import StatsCards from "../components/dashboard/StatsCards";

import { TaskContext } from "../context/TaskContext";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {
  const { tasks, goals, loading } = useContext(TaskContext);
  const { user } = useContext(AuthContext);

  const hour = new Date().getHours();
  let greeting = "Good Evening";
  if (hour < 12) greeting = "Good Morning";
  else if (hour < 17) greeting = "Good Afternoon";

  const activeTasks = tasks.filter((t) => !t.completed).slice(0, 6);

  return (
    <MainLayout>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            {greeting}, {user?.username || "User"}
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Here is your daily productivity snapshot.
          </p>
        </div>

        <Link
          to="/tasks"
          className="flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-700"
        >
          Open Kanban & Full List
          <ArrowRight size={16} />
        </Link>
      </div>

      <StatsCards />

      <div className="mt-8">
        <QuickAddTask />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TaskList
            tasks={activeTasks}
            loading={loading}
            title="Up Next"
          />
        </div>

        {/* Goals Snapshot */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <Target size={18} className="text-blue-400" />
              Active Goals
            </h2>
            <Link to="/goals" className="text-xs text-blue-400 hover:underline">
              Manage
            </Link>
          </div>

          {goals.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-400">
              No goals yet. Create one in the Goals tab to track milestones.
            </p>
          ) : (
            <div className="space-y-4">
              {goals.slice(0, 4).map((g) => (
                <div key={g.id} className="rounded-xl border border-slate-800 bg-slate-800/50 p-3.5">
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium text-white">{g.title}</span>
                    <span className="text-xs font-semibold text-blue-400">{g.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-700">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all"
                      style={{ width: `${g.progress}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-slate-400">
                    {g.completed_tasks}/{g.total_tasks} linked tasks completed
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;
