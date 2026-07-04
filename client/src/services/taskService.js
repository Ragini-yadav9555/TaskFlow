import api from "./api";

export const taskService = {
  getByBoard: async (boardId) => {
    const response = await api.get(`/tasks/board/${boardId}`);
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post("/tasks", data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put(`/tasks/${id}`, data);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  },

  move: async (id, data) => {
    const response = await api.put(`/tasks/${id}/move`, data);
    return response.data;
  },

  complete: async (id) => {
    const response = await api.put(`/tasks/${id}/complete`);
    return response.data;
  },

  addChecklistItem: async (taskId, data) => {
    const response = await api.post(`/tasks/${taskId}/checklist`, data);
    return response.data;
  },
};
