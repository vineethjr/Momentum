import MainLayout from "../components/layout/MainLayout";
import StatCard from "../components/dashboard/StatCard";
import TaskList from "../components/dashboard/TaskList";
import QuickAddTask from "../components/dashboard/QuickAddTask";
import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import { useState } from "react";
import SearchBar from "../components/dashboard/SearchBar";
import FilterBar from "../components/dashboard/FilterBar";
import TaskAnalytics from "../components/dashboard/TaskAnalytics";
import CalendarView from "../components/dashboard/CalendarView";
import KanbanBoard from "../components/kanban/KanbanBoard";
function Dashboard() {
  const { tasks, loading } = useContext(TaskContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const filteredTasks = tasks.filter((task) => {
  const matchesSearch = task.title
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesPriority =
    priorityFilter === "All" ||
    task.priority === priorityFilter;

  return matchesSearch && matchesPriority;
});

  const completedTasks = tasks.filter(task => task.completed).length;

  return (
    <MainLayout>
      <h1 className="mb-10 text-4xl font-bold">
        Good Morning, Vineeth 👋
      </h1>

      <div className="grid gap-5 md:grid-cols-4">
        <StatCard
          title="Today's Tasks"
          value={loading ? "..." : tasks.length}
          color="#3B82F6"
        />

        <StatCard
          title="Completed"
          value={loading ? "..." : completedTasks}
          color="#22C55E"
        />

        <StatCard
          title="Goals"
          value="3"
          color="#F59E0B"
        />

        <StatCard
          title="Focus Time"
          value="2h"
          color="#EF4444"
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <SearchBar
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
/>
<FilterBar
  priorityFilter={priorityFilter}
  setPriorityFilter={setPriorityFilter}
/>

<TaskList
  tasks={filteredTasks}
  loading={loading}
/>
<KanbanBoard>
<TaskAnalytics tasks={filteredTasks} /></KanbanBoard>
<CalendarView tasks={filteredTasks} />
        <QuickAddTask />
      </div>
    </MainLayout>

  );
}

export default Dashboard;