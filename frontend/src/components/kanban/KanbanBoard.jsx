import { useContext } from "react";
import { TaskContext } from "../../context/TaskContext";

import KanbanColumn from "./KanbanColumn";

function KanbanBoard() {
  const { tasks } = useContext(TaskContext);

  const todo = tasks.filter(
    (task) => task.status === "todo"
  );

  const progress = tasks.filter(
    (task) => task.status === "progress"
  );

  const completed = tasks.filter(
    (task) => task.status === "completed"
  );

  return (
    <div className="grid grid-cols-3 gap-6 mt-8">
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