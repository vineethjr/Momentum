import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { Calendar, GripVertical, Timer } from "lucide-react";

function KanbanCard({ task, isOverlay = false }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: String(task.id),
      data: { task },
    });

  const style = transform
    ? { transform: CSS.Translate.toString(transform) }
    : undefined;

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "High": return "bg-red-500/20 text-red-300 border-red-500/30";
      case "Medium": return "bg-amber-500/20 text-amber-300 border-amber-500/30";
      case "Low": return "bg-emerald-500/20 text-emerald-300 border-emerald-500/30";
      default: return "bg-slate-700 text-slate-300 border-slate-600";
    }
  };

  const subtasks = Array.isArray(task.subtasks) ? task.subtasks : [];
  const doneSubs = subtasks.filter((s) => s.done).length;

  return (
    <div
      ref={!isOverlay ? setNodeRef : undefined}
      style={style}
      className={`mb-3 rounded-xl border border-slate-700 bg-slate-800/90 p-4 shadow-sm transition hover:border-blue-500/60 ${
        isDragging ? "opacity-40" : ""
      } ${isOverlay ? "rotate-1 shadow-2xl ring-2 ring-blue-500" : ""}`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-white">{task.title}</h3>
        <button
          {...(!isOverlay ? listeners : {})}
          {...(!isOverlay ? attributes : {})}
          className="cursor-grab rounded p-1 text-slate-400 hover:bg-slate-700 hover:text-white active:cursor-grabbing"
          title="Drag to move"
        >
          <GripVertical size={15} />
        </button>
      </div>

      {task.description && (
        <p className="mt-1.5 line-clamp-2 text-xs text-slate-400">
          {task.description}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="rounded-full bg-slate-700 px-2.5 py-0.5 text-[11px] font-medium text-slate-200">
          {task.category || "General"}
        </span>
        <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${getPriorityBadge(task.priority)}`}>
          {task.priority}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1">
          <Calendar size={12} />
          {task.due_date || "No due date"}
        </span>

        <div className="flex items-center gap-2">
          {subtasks.length > 0 && (
            <span>{doneSubs}/{subtasks.length}</span>
          )}
          {task.focus_minutes > 0 && (
            <span className="flex items-center gap-0.5 text-blue-300">
              <Timer size={11} /> {task.focus_minutes}m
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default KanbanCard;
