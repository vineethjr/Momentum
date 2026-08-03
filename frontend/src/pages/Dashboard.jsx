import { useContext, useState } from "react";

import MainLayout from "../components/layout/MainLayout";
import TaskList from "../components/dashboard/TaskList";
import QuickAddTask from "../components/dashboard/QuickAddTask";
import SearchBar from "../components/dashboard/SearchBar";
import FilterBar from "../components/dashboard/FilterBar";
import TaskAnalytics from "../components/dashboard/TaskAnalytics";
import CalendarView from "../components/dashboard/CalendarView";
import StatsCards from "../components/dashboard/StatsCards";
import KanbanBoard from "../components/kanban/KanbanBoard";

import { TaskContext } from "../context/TaskContext";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {
  const { tasks, loading } = useContext(TaskContext);
  const { user } = useContext(AuthContext);

  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesPriority =
      priorityFilter === "All" ||
      task.priority === priorityFilter;

    const matchesCategory =
      categoryFilter === "All" ||
      task.category === categoryFilter;

    return (
      matchesSearch &&
      matchesPriority &&
      matchesCategory
    );
  });

  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 17) {
    greeting = "Good Afternoon";
  }

  return (
    <MainLayout>
      <h1 className="mb-10 text-4xl font-bold text-white">
        {greeting}, {user?.username || "User"} 👋
      </h1>

      {/* Dashboard Stats */}
      <StatsCards />

      {/* Search & Filters */}
      <div className="mt-8 space-y-4">
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <FilterBar
          priorityFilter={priorityFilter}
          setPriorityFilter={setPriorityFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
        />
      </div>

      {/* Quick Add */}
      <div className="mt-8">
        <QuickAddTask />
      </div>

      {/* Task List */}
      <div className="mt-8">
        <TaskList
          tasks={filteredTasks}
          loading={loading}
        />
      </div>

      {/* Kanban Board */}
      <div className="mt-8">
        <KanbanBoard tasks={filteredTasks} />
      </div>

      {/* Analytics */}
      <div className="mt-8">
        <TaskAnalytics tasks={filteredTasks} />
      </div>

      {/* Calendar */}
      <div className="mt-8">
        <CalendarView tasks={filteredTasks} />
      </div>
    </MainLayout>
  );
}

export default Dashboard;