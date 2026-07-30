import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import MainLayout from "../components/layout/MainLayout";
import { AuthContext } from "../context/AuthContext";
import { LogOut } from "lucide-react";

function Settings() {
  const navigate = useNavigate();
  const { user, logout, token } = useContext(AuthContext);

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
      const res = await axios.put(
        "/api/auth/update-username",
        { username },
        { headers: { Authorization: `Bearer ${token}` } }
      );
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
      await axios.put(
        "/api/auth/update-password",
        { currentPassword, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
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

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto px-6 py-10">

        {/* Profile Card */}
        <div className="bg-[#0b1120] border border-white/10 rounded-2xl p-6 mb-6 shadow-lg shadow-black/20">
          <h2 className="text-lg font-semibold text-white mb-5">Profile</h2>

          <label className="block text-sm text-slate-400 mb-1.5">
            Username
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-[#020617] border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-blue-500 transition-colors"
          />

          <button
            onClick={handleUsernameUpdate}
            disabled={loadingUsername}
            className="mt-4 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            {loadingUsername ? "Updating..." : "Update Username"}
          </button>

          {usernameMsg.text && (
            <p
              className={`mt-3 text-sm ${
                usernameMsg.type === "success" ? "text-emerald-400" : "text-red-400"
              }`}
            >
              {usernameMsg.text}
            </p>
          )}
        </div>

        {/* Password Card */}
        <div className="bg-[#0b1120] border border-white/10 rounded-2xl p-6 mb-6 shadow-lg shadow-black/20">
          <h2 className="text-lg font-semibold text-white mb-5">Change Password</h2>

          <label className="block text-sm text-slate-400 mb-1.5">
            Current Password
          </label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full bg-[#020617] border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-blue-500 transition-colors"
          />

          <label className="block text-sm text-slate-400 mb-1.5 mt-4">
            New Password
          </label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full bg-[#020617] border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-blue-500 transition-colors"
          />

          <button
            onClick={handlePasswordUpdate}
            disabled={loadingPassword}
            className="mt-4 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            {loadingPassword ? "Updating..." : "Update Password"}
          </button>

          {passwordMsg.text && (
            <p
              className={`mt-3 text-sm ${
                passwordMsg.type === "success" ? "text-emerald-400" : "text-red-400"
              }`}
            >
              {passwordMsg.text}
            </p>
          )}
        </div>

        {/* Danger Zone */}
        <div className="bg-[#0b1120] border border-red-500/20 rounded-2xl p-6 shadow-lg shadow-black/20">
          <h2 className="text-lg font-semibold text-red-400 mb-5">Account</h2>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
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