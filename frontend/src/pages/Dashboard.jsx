import MainLayout from "../components/layout/MainLayout";
import StatCard from "../components/dashboard/StatCard";
import TaskList from "../components/dashboard/TaskList";
import QuickAddTask from "../components/dashboard/QuickAddTask";

function Dashboard() {
  return (
    <MainLayout>
      <h1 className="mb-10 text-4xl font-bold">
        Good Morning, Vineeth 👋
      </h1>

      <div className="grid gap-5 md:grid-cols-4">
        <StatCard title="Today's Tasks" value="12" color="#3B82F6" />
        <StatCard title="Completed" value="8" color="#22C55E" />
        <StatCard title="Goals" value="3" color="#F59E0B" />
        <StatCard title="Focus Time" value="2h" color="#EF4444" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <TaskList />
        <QuickAddTask />
      </div>
    </MainLayout>
  );
}

export default Dashboard;