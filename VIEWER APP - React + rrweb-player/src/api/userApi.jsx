//create a service for getuserInfo

import { ApiEndpoints } from "./apiendpoint";
import api from "./axiosInstance";

export const getUserinfo = () => {
  return api.get(`${ApiEndpoints.User}/getUserInfo`);
};
