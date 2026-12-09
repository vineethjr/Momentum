import { useContext } from "react";
import MainLayout from "../components/layout/MainLayout";
import StatsCards from "../components/dashboard/StatsCards";
import TaskAnalytics from "../components/dashboard/TaskAnalytics";
import { TaskContext } from "../context/TaskContext";

function Statistics() {
  const { tasks } = useContext(TaskContext);

  return (
    <MainLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white">Statistics & Insights</h1>
        <p className="text-sm text-slate-400">
          Track completion rates, category distribution, and focus time.
        </p>
      </div>

      <div className="space-y-8">
        <StatsCards />
        <TaskAnalytics tasks={tasks} />
      </div>
    </MainLayout>
  );
}

export default Statistics;
