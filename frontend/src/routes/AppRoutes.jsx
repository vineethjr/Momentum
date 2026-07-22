import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Calendar from "../pages/Calendar";
import Tasks from "../pages/Tasks";
import Statistics from "../pages/Statistics";
import Settings from "../pages/Settings";
import Goals from "../pages/Goals";
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>} />
        <Route path="/register" element={<Register />} />
        <Route path="/calendar" element={<ProtectedRoute>
      <Calendar />
    </ProtectedRoute>} />
        <Route path="/tasks" element={<ProtectedRoute>
      <Tasks />
    </ProtectedRoute>} />
        <Route path="/statistics" element={ <ProtectedRoute>
      <Statistics />
    </ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute>
      <Settings />
    </ProtectedRoute>} />
        <Route path="/goals" element={<ProtectedRoute>
      <Goals />
    </ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;