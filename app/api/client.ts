import { create } from "apisauce";
import { AxiosRequestConfig } from "axios";

import authStorage from "../auth/storage";

const apiClient = create({
  baseURL: "http://192.168.50.83:9001/api",
});

apiClient.addAsyncRequestTransform(async (request: AxiosRequestConfig) => {
  const authToken = await authStorage.getToken();
  if (!authToken) return;
  if (!request.headers) request.headers = {};
  request.headers["x-auth-token"] = authToken;
});

export default apiClient;
