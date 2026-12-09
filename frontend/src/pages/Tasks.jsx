import { useContext, useState } from "react";
import { LayoutList, Columns3 } from "lucide-react";

import MainLayout from "../components/layout/MainLayout";
import QuickAddTask from "../components/dashboard/QuickAddTask";
import SearchBar from "../components/dashboard/SearchBar";
import FilterBar from "../components/dashboard/FilterBar";
import TaskList from "../components/dashboard/TaskList";
import KanbanBoard from "../components/kanban/KanbanBoard";
import { TaskContext } from "../context/TaskContext";

function Tasks() {
  const { tasks, loading } = useContext(TaskContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [viewMode, setViewMode] = useState("list"); // "list" | "kanban"

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesPriority =
      priorityFilter === "All" || task.priority === priorityFilter;
    const matchesCategory =
      categoryFilter === "All" || task.category === categoryFilter;
    return matchesSearch && matchesPriority && matchesCategory;
  });

  return (
    <MainLayout>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Tasks</h1>
          <p className="text-sm text-slate-400">
            Manage tasks in list view or drag cards across the Kanban board.
          </p>
        </div>

        <div className="flex rounded-xl border border-slate-800 bg-slate-900 p-1">
          <button
            onClick={() => setViewMode("list")}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
              viewMode === "list"
                ? "bg-blue-600 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <LayoutList size={15} />
            List
          </button>
          <button
            onClick={() => setViewMode("kanban")}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
              viewMode === "kanban"
                ? "bg-blue-600 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Columns3 size={15} />
            Kanban
          </button>
        </div>
      </div>

      <QuickAddTask />

      <div className="mt-6 space-y-4">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <FilterBar
          priorityFilter={priorityFilter}
          setPriorityFilter={setPriorityFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
        />
      </div>

      <div className="mt-6">
        {viewMode === "list" ? (
          <TaskList tasks={filteredTasks} loading={loading} title="All Tasks" />
        ) : (
          <KanbanBoard tasks={filteredTasks} />
        )}
      </div>
    </MainLayout>
  );
}

export default Tasks;
