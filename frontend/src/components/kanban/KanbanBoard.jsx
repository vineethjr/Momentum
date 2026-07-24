import { useContext } from "react";
import { TaskContext } from "../../context/TaskContext";

import KanbanColumn from "./KanbanColumn";

function KanbanBoard() {
  const { tasks } = useContext(TaskContext);

  const pending = tasks.filter((task) => !task.completed);

  const completed = tasks.filter((task) => task.completed);

  return (
    <div className="grid grid-cols-2 gap-6 mt-8">
      <KanbanColumn
        title="📋 Pending"
        tasks={pending}
      />

      <KanbanColumn
        title="✅ Completed"
        tasks={completed}
      />
    </div>
  );
}

export default KanbanBoard;