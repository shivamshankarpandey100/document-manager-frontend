// export const API_BASE = "http://localhost:8080/api/documents";
import axios from "axios";

export const API_BASE = axios.create({
  baseURL: "http://localhost:8080/api/documents", // backend URL
});
