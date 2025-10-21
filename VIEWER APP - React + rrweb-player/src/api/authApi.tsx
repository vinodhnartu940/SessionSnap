import { ApiEndpoints } from "./apiendpoint";
import api from "./axiosInstance";

//services

export const login = (data: any) =>
  api.post(`${ApiEndpoints.Auth}/login`, data);

export const signup = (data: any) => {
  return api.post(`${ApiEndpoints.Auth}/register`, data);
};
