import api from "./api";

export const commentService = {
  getByTask: async (taskId) => {
    const response = await api.get(`/comments/task/${taskId}`);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post("/comments", data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put(`/comments/${id}`, data);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/comments/${id}`);
    return response.data;
  },
};
