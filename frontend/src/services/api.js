import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const playerService = {
  getAllPlayers: async (page = 1, limit = 10) => {
    const response = await api.get(`/players?page=${page}&limit=${limit}`);
    return response.data;
  },

  getPlayerById: async (id) => {
    const response = await api.get(`/players/${id}`);
    return response.data;
  },

  createPlayer: async (playerData) => {
    const response = await api.post('/players', playerData);
    return response.data;
  },

  updatePlayer: async (id, playerData) => {
    const response = await api.put(`/players/${id}`, playerData);
    return response.data;
  },

  deletePlayer: async (id) => {
    const response = await api.delete(`/players/${id}`);
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/players/stats/all');
    return response.data;
  },
};

export default api;
