import axios from "axios";

const api = axios.create({
  baseURL: `${process.env.NODE_ENV}/api/v1`,
  withCredentials: true,
});

export default api;
