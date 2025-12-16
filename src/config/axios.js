// src/config/axios.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://newsdata.io/api/1/",
  timeout: 15000,
});

export default api;