import { useContext, useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { toast } from "react-toastify";

import KanbanColumn from "./KanbanColumn";
import KanbanCard from "./KanbanCard";
import { TaskContext } from "../../context/TaskContext";
import { updateTask } from "../../services/taskService";

function KanbanBoard({ tasks }) {
  const { setTasks, fetchTasks } = useContext(TaskContext);
  const [activeTask, setActiveTask] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const todo = tasks.filter(
    (task) => !task.completed && (task.status === "todo" || !task.status)
  );
  const progress = tasks.filter(
    (task) => !task.completed && task.status === "progress"
  );
  const completed = tasks.filter(
    (task) => task.completed || task.status === "completed"
  );

  const handleDragStart = (event) => {
    setActiveTask(event.active.data.current?.task || null);
  };

  const handleDragEnd = async (event) => {
    setActiveTask(null);
    const { active, over } = event;
    if (!over) return;

    const targetStatus = over.id; // "todo" | "progress" | "completed"
    const task = active.data.current?.task;
    if (!task) return;

    const currentStatus = task.completed ? "completed" : task.status || "todo";
    if (currentStatus === targetStatus) return;

    // Optimistic update
    setTasks((prev) =>
      prev.map((t) =>
        t.id === task.id
          ? { ...t, status: targetStatus, completed: targetStatus === "completed" }
          : t
      )
    );

    try {
      await updateTask(task.id, {
        status: targetStatus,
        completed: targetStatus === "completed",
      });
      await fetchTasks();
      toast.success(`Moved "${task.title}"`);
    } catch {
      await fetchTasks();
      toast.error("Failed to move task");
    }
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid gap-6 md:grid-cols-3">
        <KanbanColumn id="todo" title="To Do" tasks={todo} />
        <KanbanColumn id="progress" title="In Progress" tasks={progress} />
        <KanbanColumn id="completed" title="Completed" tasks={completed} />
      </div>

      <DragOverlay>
        {activeTask ? <KanbanCard task={activeTask} isOverlay /> : null}
      </DragOverlay>
    </DndContext>
  );
}

export default KanbanBoard;
