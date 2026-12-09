import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Download } from "lucide-react";
import { toast } from "react-toastify";

import MainLayout from "../components/layout/MainLayout";
import { AuthContext } from "../context/AuthContext";
import { TaskContext } from "../context/TaskContext";
import api from "../api/api";
import { exportTasksIcs } from "../services/taskService";

function Settings() {
  const navigate = useNavigate();
  const { user, updateUser, logout } = useContext(AuthContext);
  const { tasks } = useContext(TaskContext);

  const [username, setUsername] = useState(user?.username || "");
  const [usernameMsg, setUsernameMsg] = useState({ text: "", type: "" });
  const [loadingUsername, setLoadingUsername] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState({ text: "", type: "" });
  const [loadingPassword, setLoadingPassword] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleUsernameUpdate = async () => {
    if (!username.trim()) {
      setUsernameMsg({ text: "Username cannot be empty", type: "error" });
      return;
    }
    setLoadingUsername(true);
    setUsernameMsg({ text: "", type: "" });
    try {
      const res = await api.put("/auth/update-username", { username: username.trim() });
      if (res.data?.user) {
        updateUser(res.data.user);
      }
      setUsernameMsg({ text: "Username updated successfully", type: "success" });
    } catch (err) {
      setUsernameMsg({
        text: err.response?.data?.message || "Failed to update username",
        type: "error",
      });
    } finally {
      setLoadingUsername(false);
    }
  };

  const handlePasswordUpdate = async () => {
    if (!currentPassword || !newPassword) {
      setPasswordMsg({ text: "Please fill in both fields", type: "error" });
      return;
    }
    setLoadingPassword(true);
    setPasswordMsg({ text: "", type: "" });
    try {
      await api.put("/auth/update-password", { currentPassword, newPassword });
      setPasswordMsg({ text: "Password updated successfully", type: "success" });
      setCurrentPassword("");
      setNewPassword("");
    } catch (err) {
      setPasswordMsg({
        text: err.response?.data?.message || "Failed to update password",
        type: "error",
      });
    } finally {
      setLoadingPassword(false);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "momentum-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded JSON backup");
  };

  const handleExportIcs = async () => {
    try {
      const res = await exportTasksIcs();
      const url = URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = "momentum-tasks.ics";
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Downloaded .ics calendar");
    } catch {
      toast.error("Failed to export .ics");
    }
  };

  return (
    <MainLayout>
      <div className="mx-auto max-w-2xl space-y-6 py-4">
        <h1 className="text-3xl font-bold text-white">Settings</h1>

        {/* Profile Card */}
        <div className="rounded-2xl border border-white/10 bg-[#0b1120] p-6 shadow-lg">
          <h2 className="mb-5 text-lg font-semibold text-white">Profile</h2>
          <label className="mb-1.5 block text-sm text-slate-400">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#020617] px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500"
          />
          <button
            onClick={handleUsernameUpdate}
            disabled={loadingUsername}
            className="mt-4 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:bg-slate-700"
          >
            {loadingUsername ? "Updating..." : "Update Username"}
          </button>
          {usernameMsg.text && (
            <p className={`mt-3 text-sm ${usernameMsg.type === "success" ? "text-emerald-400" : "text-red-400"}`}>
              {usernameMsg.text}
            </p>
          )}
        </div>

        {/* Password Card */}
        <div className="rounded-2xl border border-white/10 bg-[#0b1120] p-6 shadow-lg">
          <h2 className="mb-5 text-lg font-semibold text-white">Change Password</h2>
          <label className="mb-1.5 block text-sm text-slate-400">Current Password</label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#020617] px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500"
          />
          <label className="mb-1.5 mt-4 block text-sm text-slate-400">New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#020617] px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500"
          />
          <button
            onClick={handlePasswordUpdate}
            disabled={loadingPassword}
            className="mt-4 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:bg-slate-700"
          >
            {loadingPassword ? "Updating..." : "Update Password"}
          </button>
          {passwordMsg.text && (
            <p className={`mt-3 text-sm ${passwordMsg.type === "success" ? "text-emerald-400" : "text-red-400"}`}>
              {passwordMsg.text}
            </p>
          )}
        </div>

        {/* Data Export */}
        <div className="rounded-2xl border border-white/10 bg-[#0b1120] p-6 shadow-lg">
          <h2 className="mb-2 text-lg font-semibold text-white">Data & Calendar Export</h2>
          <p className="mb-4 text-xs text-slate-400">
            Download a JSON backup of your tasks or export your schedule as an .ics calendar file.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleExportJson}
              className="flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-700"
            >
              <Download size={15} />
              Export JSON
            </button>
            <button
              onClick={handleExportIcs}
              className="flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-700"
            >
              <Download size={15} />
              Export Calendar (.ics)
            </button>
          </div>
        </div>

        {/* Account */}
        <div className="rounded-2xl border border-red-500/20 bg-[#0b1120] p-6 shadow-lg">
          <h2 className="mb-4 text-lg font-semibold text-red-400">Account</h2>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>
    </MainLayout>
  );
}

export default Settings;
