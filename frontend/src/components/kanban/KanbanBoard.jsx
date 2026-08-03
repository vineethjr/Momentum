import KanbanColumn from "./KanbanColumn";

function KanbanBoard({ tasks }) {
  const todo = tasks.filter(
    (task) => task.status === "todo"
  );

  const progress = tasks.filter(
    (task) => task.status === "progress"
  );

  const completed = tasks.filter(
    (task) =>
      task.status === "completed" ||
      task.completed
  );

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <KanbanColumn
        title="📋 To Do"
        tasks={todo}
      />

      <KanbanColumn
        title="🚀 In Progress"
        tasks={progress}
      />

      <KanbanColumn
        title="✅ Completed"
        tasks={completed}
      />
    </div>
  );
}

export default KanbanBoard;