import api from "./api";

export const projectService = {
  getAll: async () => {
    const response = await api.get("/projects");
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/projects/${id}`);
    return response.data;
  },

  getBoards: async (projectId) => {
    const response = await api.get(`/projects/${projectId}/boards`);
    return response.data;
  },

  getStats: async () => {
    const response = await api.get("/projects/stats");
    return response.data;
  },

  create: async (data) => {
    const response = await api.post("/projects", data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put(`/projects/${id}`, data);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/projects/${id}`);
    return response.data;
  },

  addMember: async (projectId, memberId) => {
    const response = await api.post(`/projects/${projectId}/members`, {
      memberId,
    });
    return response.data;
  },

  removeMember: async (projectId, memberId) => {
    const response = await api.delete(
      `/projects/${projectId}/members/${memberId}`,
    );
    return response.data;
  },
};
