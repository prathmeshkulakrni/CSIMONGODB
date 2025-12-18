import axios from "axios";

// Default local API base URL (change if your backend uses a different host/port)
const API_BASE_URL = "http://localhost:5000";
// Use REACT_APP_API env var when provided; otherwise use local default
const BASE_URL = process.env.REACT_APP_API || API_BASE_URL;

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export const apiConnector = async (
  method,
  url,
  bodyData = null,
  headers = {},
  params = null
) => {
  try {
    // Attach Authorization header automatically when token exists in localStorage
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

    const response = await axiosInstance({
      method,
      url,
      data: bodyData,
      headers: { ...headers, ...authHeader },
      params,
    });

    return response; // always return axios response
  } catch (error) {
    console.error("API CONNECTOR ERROR:", error);
    throw error;
  }
};