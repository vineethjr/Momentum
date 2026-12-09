import { useContext } from "react";
import { Download } from "lucide-react";
import { toast } from "react-toastify";

import MainLayout from "../components/layout/MainLayout";
import CalendarView from "../components/dashboard/CalendarView";
import { TaskContext } from "../context/TaskContext";
import { exportTasksIcs } from "../services/taskService";

function Calendar() {
  const { tasks } = useContext(TaskContext);

  const handleExportIcs = async () => {
    try {
      const res = await exportTasksIcs();
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = "momentum-tasks.ics";
      a.click();
      window.URL.revokeObjectURL(url);
      toast.success("Exported calendar (.ics)");
    } catch {
      toast.error("Failed to export calendar");
    }
  };

  return (
    <MainLayout>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Calendar</h1>
          <p className="text-sm text-slate-400">
            Tasks with due dates appear on your schedule.
          </p>
        </div>

        <button
          onClick={handleExportIcs}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-500"
        >
          <Download size={15} />
          Export .ics
        </button>
      </div>

      <CalendarView tasks={tasks} />
    </MainLayout>
  );
}

export default Calendar;
