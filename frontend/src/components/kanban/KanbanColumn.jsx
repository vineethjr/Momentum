import KanbanCard from "./KanbanCard";

function KanbanColumn({ title, tasks }) {
  return (
    <div className="bg-gray-100 rounded-xl p-4 min-h-[500px]">
      <h2 className="text-lg font-bold mb-4">
        {title}
      </h2>

      {tasks.length === 0 ? (
        <p className="text-gray-400 text-sm">
          No Tasks
        </p>
      ) : (
        tasks.map((task) => (
          <KanbanCard
            key={task.id}
            task={task}
          />
        ))
      )}
    </div>
  );
}

export default KanbanColumn;