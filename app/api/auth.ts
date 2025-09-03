import { ApiResponse } from "apisauce";
import client from "./client";

const login = async (email: string, password: string): Promise<string> => {
  const response: ApiResponse<string> = await client.post("/auth", {
    email,
    password,
  });

  if (response.ok && response.data) {
    return response.data; // повертаємо токен
  } else {
    throw new Error(response.problem || "Login failed");
  }
};

export default {
  login,
};
