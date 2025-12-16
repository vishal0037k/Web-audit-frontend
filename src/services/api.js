import axios from "axios";

const API = axios.create({
  baseURL: "https://web-audit-backend.onrender.com/api",
  timeout: 60000,
});

export const auditWebsite = (url) =>
  API.post("/audit", { url });
