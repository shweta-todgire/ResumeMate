import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: true,  // 🔥 critical for session cookies
});

export default api;
