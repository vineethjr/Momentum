import { Bell, UserCircle2, LogOut } from "lucide-react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { AuthContext } from "../../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();

    toast.info("👋 Logged out successfully!");

    navigate("/login", { replace: true });
  };

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-800 bg-slate-900 px-6">
      {/* Left */}
      <div>
        <h2 className="text-xl font-semibold text-white">
          Welcome back 👋
        </h2>

        <p className="text-sm text-slate-400">
          Stay productive today.
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">
        {/* Notification */}
        <button className="relative">
          <Bell
            size={22}
            className="cursor-pointer text-slate-300 transition hover:text-white"
          />

          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        {/* User */}
        <div className="flex items-center gap-3">
          <UserCircle2
            size={38}
            className="text-slate-300"
          />

          <div>
            <h3 className="font-semibold text-white">
              {user?.username || "Vineeth"}
            </h3>

            <p className="text-xs text-slate-400">
              Productivity Enthusiast
            </p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;