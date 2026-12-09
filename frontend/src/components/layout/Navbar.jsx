import { Bell, UserCircle2, LogOut, Menu, Search, Timer, Flame } from "lucide-react";
import { useContext, useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { AuthContext } from "../../context/AuthContext";
import { TaskContext } from "../../context/TaskContext";

function Navbar({ onMenuClick, onOpenCommandPalette }) {
  const { user, logout } = useContext(AuthContext);
  const { stats, setFocusOpen } = useContext(TaskContext);
  const navigate = useNavigate();

  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    toast.info("Logged out successfully!");
    navigate("/login", { replace: true });
  };

  const notifications = stats?.notifications || [];

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-800 bg-slate-900/95 px-4 backdrop-blur-sm sm:px-6">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 hover:text-white lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <div className="hidden sm:block">
          <h2 className="text-base font-semibold text-white">
            Welcome back, {user?.username || "User"}
          </h2>
          <p className="text-xs text-slate-400">
            {stats
              ? `Momentum Score: ${stats.momentum_score}/100`
              : "Stay productive today."}
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Streak pill */}
        {stats && stats.streak_days > 0 && (
          <div
            title="Current daily completion streak"
            className="hidden items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-400 md:flex"
          >
            <Flame size={14} />
            <span>{stats.streak_days}d streak</span>
          </div>
        )}

        {/* Command Palette Trigger */}
        <button
          onClick={onOpenCommandPalette}
          className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
          title="Open Command Palette (Ctrl+K)"
        >
          <Search size={14} />
          <span className="hidden md:inline">Quick Jump</span>
          <kbd className="hidden rounded bg-slate-700 px-1.5 py-0.5 text-[10px] text-slate-300 sm:inline">
            Ctrl+K
          </kbd>
        </button>

        {/* Focus Timer Trigger */}
        <button
          onClick={() => setFocusOpen((prev) => !prev)}
          className="flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-600/15 px-3 py-1.5 text-xs font-medium text-blue-300 transition hover:bg-blue-600/25"
          title="Toggle Focus Timer"
        >
          <Timer size={15} />
          <span className="hidden sm:inline">Focus</span>
        </button>

        {/* Notification Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen((prev) => !prev)}
            className="relative rounded-lg p-2 text-slate-300 transition hover:bg-slate-800 hover:text-white"
            aria-label="Notifications"
          >
            <Bell size={20} />
            {notifications.length > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-red-500" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 z-50 mt-2 w-80 rounded-xl border border-slate-700 bg-slate-900 p-3 shadow-2xl">
              <div className="mb-2 flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-sm font-semibold text-white">Notifications</span>
                <span className="text-xs text-slate-400">
                  {notifications.length} alerts
                </span>
              </div>

              {notifications.length === 0 ? (
                <p className="py-4 text-center text-xs text-slate-400">
                  You&apos;re all caught up! No overdue or due-today tasks.
                </p>
              ) : (
                <div className="max-h-64 space-y-2 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        setNotifOpen(false);
                        navigate("/tasks");
                      }}
                      className="cursor-pointer rounded-lg border border-slate-800 bg-slate-800/50 p-2.5 transition hover:border-slate-600"
                    >
                      <p className="text-xs font-medium text-white">{n.title}</p>
                      <p className="mt-0.5 text-[11px] text-slate-400">{n.subtitle}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* User */}
        <div className="hidden items-center gap-2.5 sm:flex">
          <UserCircle2 size={32} className="text-slate-300" />
          <div className="leading-tight">
            <h3 className="text-sm font-semibold text-white">
              {user?.username || "User"}
            </h3>
            <p className="text-[11px] text-slate-400">
              {user?.email || ""}
            </p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 rounded-lg bg-red-600/90 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-red-600"
        >
          <LogOut size={15} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
