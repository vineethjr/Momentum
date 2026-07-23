function KanbanCard({ task }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 mb-3 border">
      <h3 className="font-semibold text-gray-800">
        {task.title}
      </h3>

      {task.description && (
        <p className="text-sm text-gray-600 mt-2">
          {task.description}
        </p>
      )}

      <div className="flex justify-between mt-3 text-xs">
        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">
          {task.priority}
        </span>

        {task.due_date && (
          <span className="text-gray-500">
            {task.due_date}
          </span>
        )}
      </div>
    </div>
  );
}

export default KanbanCard;