import axios from "axios";
import { toast } from "react-toastify";
import { ApiEndpoints } from "./apiendpoint";

const api = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: true, // important!
  headers: {
    "Content-Type": "application/json",
    // Add other default headers if needed
  },
});
// Add a request interceptor (optional)

let getToken = () => null;
let saveToken = (token) => {};

export const attachTokenHandlers = (getAccessToken, setAccessToken) => {
  getToken = getAccessToken;
  saveToken = (token) => setAccessToken(token); // ✅ wrap here so axios can safely call with token
};

api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error("[Request Error]", error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response: any) => {
    toast.success(response);
    return response;
  },
  async (error) => {
    // Example: handle 401 errors globally
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      console.error("Unauthorized! Redirect to login.");
      // Optionally: redirect to login page
      originalRequest._retry = true;

      try {
        const res = await api.get(`${ApiEndpoints.Auth}/refresh`, {
          withCredentials: true,
        });

        const newAccessToken = res.data.accessToken;
        saveToken(newAccessToken);
        originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        console.error("Refresh token failed");
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export default api;
