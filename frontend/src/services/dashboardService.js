import api from "../api/api";

export const getDashboardStats = () => api.get("/dashboard/stats");
