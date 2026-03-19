import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
});

export const SalaAPI = {
  getAll: () => api.get("/salas/"),
  getById: (id) => api.get(`/salas/${id}`),
  create: (data) => api.post("/salas/", data),
  update: (id, data) => api.put(`/salas/${id}`, data),
  delete: (id) => api.delete(`/salas/${id}`),
};

export default api;