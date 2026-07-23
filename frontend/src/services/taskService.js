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

export const updateTask = (token, id, data) => {
  return api.put(`/tasks/${id}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
export const deleteTask = (token, id) => {
  return api.delete(`/tasks/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};