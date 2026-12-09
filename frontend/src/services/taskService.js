import api from "../api/api";

export const getTasks = () => api.get("/tasks/");

export const createTask = (_tokenOrData, maybeData) => {
  const payload = maybeData !== undefined ? maybeData : _tokenOrData;
  return api.post("/tasks/", payload);
};

export const updateTask = (_tokenOrId, idOrData, maybeData) => {
  if (maybeData !== undefined) {
    return api.put(`/tasks/${idOrData}`, maybeData);
  }
  return api.put(`/tasks/${_tokenOrId}`, idOrData);
};

export const deleteTask = (_tokenOrId, maybeId) => {
  const id = maybeId !== undefined ? maybeId : _tokenOrId;
  return api.delete(`/tasks/${id}`);
};

export const logFocusMinutes = (id, minutes) =>
  api.post(`/tasks/${id}/focus`, { minutes });

export const exportTasksIcs = () =>
  api.get("/tasks/export/ics", { responseType: "blob" });
