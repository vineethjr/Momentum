import { useDroppable } from "@dnd-kit/core";
import KanbanCard from "./KanbanCard";

function KanbanColumn({ id, title, tasks, accent = "border-slate-800" }) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`min-h-[420px] rounded-2xl border bg-slate-900 p-4 transition ${
        isOver ? "border-blue-500 bg-slate-900/90 ring-2 ring-blue-500/30" : accent
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-bold text-white">{title}</h2>
        <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-semibold text-slate-300">
          {tasks.length}
        </span>
      </div>

      {tasks.length === 0 ? (
        <div className="flex h-32 items-center justify-center rounded-xl border border-dashed border-slate-700 text-xs text-slate-500">
          Drop tasks here
        </div>
      ) : (
        tasks.map((task) => <KanbanCard key={task.id} task={task} />)
      )}
    </div>
  );
}

export default KanbanColumn;
