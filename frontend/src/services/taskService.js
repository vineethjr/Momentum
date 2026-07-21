import api from "../api/api";

export const getTasks = (token) =>
  api.get("/tasks/", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

export const createTask = (token, data) =>
  api.post("/tasks/", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });