import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  CheckSquare,
  Calendar,
  Target,
  BarChart3,
  Settings,
  Plus,
  Timer,
  Search,
} from "lucide-react";
import { toast } from "react-toastify";

import { TaskContext } from "../../context/TaskContext";
import { createTask } from "../../services/taskService";
import { parseNaturalTaskInput } from "../../utils/taskParser";

function CommandPalette({ open, onClose }) {
  const navigate = useNavigate();
  const { fetchTasks, setFocusOpen } = useContext(TaskContext);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  if (!open) return null;

  const actions = [
    { label: "Go to Dashboard", icon: LayoutDashboard, run: () => navigate("/dashboard") },
    { label: "Go to Tasks & Kanban", icon: CheckSquare, run: () => navigate("/tasks") },
    { label: "Go to Calendar", icon: Calendar, run: () => navigate("/calendar") },
    { label: "Go to Goals", icon: Target, run: () => navigate("/goals") },
    { label: "Go to Statistics", icon: BarChart3, run: () => navigate("/statistics") },
    { label: "Go to Settings", icon: Settings, run: () => navigate("/settings") },
    { label: "Toggle Focus Timer", icon: Timer, run: () => setFocusOpen((p) => !p) },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  const handleQuickCreate = async () => {
    if (!query.trim()) return;
    const parsed = parseNaturalTaskInput(query);
    if (!parsed.title) return;
    try {
      await createTask(parsed);
      await fetchTasks();
      toast.success(`Created "${parsed.title}"`);
      onClose();
    } catch {
      toast.error("Failed to create task");
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
          <Search size={18} className="text-slate-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              if (e.key === "Enter" && filtered.length === 0 && query.trim()) {
                handleQuickCreate();
              }
            }}
            placeholder="Type a command or a new task (e.g. Read #Study tomorrow !High)..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
          />
        </div>

        <div className="max-h-72 overflow-y-auto p-2">
          {query.trim() && (
            <button
              onClick={handleQuickCreate}
              className="mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-blue-400 transition hover:bg-slate-800"
            >
              <Plus size={16} />
              <span>
                Quick add task: <strong className="text-white">{query}</strong>
              </span>
            </button>
          )}

          {filtered.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                onClick={() => {
                  action.run();
                  onClose();
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-slate-200 transition hover:bg-slate-800"
              >
                <Icon size={16} className="text-slate-400" />
                <span>{action.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;
