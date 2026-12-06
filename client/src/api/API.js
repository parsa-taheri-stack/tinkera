import axios from "axios";

const API = axios.create({
  baseURL: `http://${import.meta.env.API_URL || "localhost:4000"}/api/v1/`,
  timeout: 5000,
  withCredentials: true,
});

export default API;
