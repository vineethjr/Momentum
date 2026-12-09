import { useContext, useEffect, useState } from "react";
import { Play, Pause, RotateCcw, CheckCircle2, X, Timer } from "lucide-react";
import { toast } from "react-toastify";

import { TaskContext } from "../../context/TaskContext";
import { logFocusMinutes } from "../../services/taskService";

const PRESETS = [
  { label: "25m Focus", minutes: 25 },
  { label: "15m Sprint", minutes: 15 },
  { label: "5m Break", minutes: 5 },
];

function FocusTimer() {
  const { tasks, focusTask, setFocusTask, focusOpen, setFocusOpen, fetchTasks } =
    useContext(TaskContext);

  const [presetMinutes, setPresetMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  const pendingTasks = tasks.filter((t) => !t.completed);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (secondsLeft === 0 && !running) {
      toast.success("Focus session complete!");
      if (focusTask) {
        logFocusMinutes(focusTask.id, presetMinutes)
          .then(() => fetchTasks())
          .catch(() => {});
      }
    }
  }, [secondsLeft, running, focusTask, presetMinutes, fetchTasks]);

  if (!focusOpen) return null;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const selectPreset = (m) => {
    setRunning(false);
    setPresetMinutes(m);
    setSecondsLeft(m * 60);
  };

  const handleLogEarly = async () => {
    const elapsed = Math.max(1, Math.round((presetMinutes * 60 - secondsLeft) / 60));
    if (!focusTask) {
      toast.info("Select a task to log focus minutes.");
      return;
    }
    try {
      await logFocusMinutes(focusTask.id, elapsed);
      await fetchTasks();
      toast.success(`Logged ${elapsed}m on "${focusTask.title}"`);
      setRunning(false);
      setSecondsLeft(presetMinutes * 60);
    } catch {
      toast.error("Failed to log focus time");
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 w-80 rounded-2xl border border-slate-700 bg-slate-900 p-4 shadow-2xl">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Timer size={16} className="text-blue-400" />
          Focus Mode
        </div>
        <button
          onClick={() => setFocusOpen(false)}
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <X size={16} />
        </button>
      </div>

      {/* Task Selector */}
      <select
        value={focusTask?.id || ""}
        onChange={(e) => {
          const found = pendingTasks.find((t) => String(t.id) === e.target.value);
          setFocusTask(found || null);
        }}
        className="mb-3 w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-white outline-none"
      >
        <option value="">Select a task to focus on...</option>
        {pendingTasks.map((t) => (
          <option key={t.id} value={t.id}>
            {t.title} ({t.focus_minutes || 0}m logged)
          </option>
        ))}
      </select>

      {/* Presets */}
      <div className="mb-3 flex gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => selectPreset(p.minutes)}
            className={`flex-1 rounded-lg py-1 text-xs font-medium transition ${
              presetMinutes === p.minutes
                ? "bg-blue-600 text-white"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Clock */}
      <div className="my-3 text-center font-mono text-4xl font-bold tracking-wider text-white">
        {mins}:{secs}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => setRunning((r) => !r)}
          className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
        >
          {running ? <Pause size={14} /> : <Play size={14} />}
          {running ? "Pause" : "Start"}
        </button>

        <button
          onClick={() => {
            setRunning(false);
            setSecondsLeft(presetMinutes * 60);
          }}
          className="rounded-xl bg-slate-800 p-2 text-slate-300 hover:bg-slate-700 hover:text-white"
          title="Reset"
        >
          <RotateCcw size={15} />
        </button>

        <button
          onClick={handleLogEarly}
          className="flex items-center gap-1 rounded-xl bg-emerald-600/20 px-3 py-2 text-xs font-medium text-emerald-400 hover:bg-emerald-600/30"
          title="Save elapsed focus time to task"
        >
          <CheckCircle2 size={14} />
          Log
        </button>
      </div>
    </div>
  );
}

export default FocusTimer;
