import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE,
  timeout: 8000,
});

export default api;


// Attach Authorization header automatically if token in localStorage
api.interceptors.request.use((config) => {
  try {
    const raw = localStorage.getItem('userInfo');
    if (raw) {
      const parsed = JSON.parse(raw);
      const token = parsed.token || parsed?.token;
      if (token) config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (e) {}
  return config;
});
