import axios from 'axios';
import { io } from 'socket.io-client';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

export const socket = io(SOCKET_URL);

// Create single axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Services
export const getDashboardInfo = () => api.get('/dashboard');
export const getCattleDetails = (id) => api.get(`/cattle/${id}`);
export const getAlerts = () => api.get('/alerts');
export const getCattleHistory = (id) => api.get(`/cattle/${id}/history`);
export const updateCattleName = (id, name) => api.patch(`/cattle/${id}/name`, { name });
export const triggerInterruption = (data) => api.post('/interruption', data);

export default api;
