import { ApiResponse } from "apisauce";
import client from "./client";
import { IError, IUser, IUserInfo } from "../types/intefaces";

const ENDPOINT = "/users";

const getUsers = async (): Promise<IUser[]> => {
  const response: ApiResponse<IUser[], IError> = await client.get(ENDPOINT);
  if (response.ok && response.data) {
    return response.data;
  } else {
    throw new Error(response.problem || "Failed to load users");
  }
};

const getUserById = async (id: string): Promise<IUser> => {
  const response: ApiResponse<IUser, IError> = await client.get(
    `${ENDPOINT}/${id}`
  );
  if (response.ok && response.data) {
    return response.data;
  } else {
    throw new Error(response.problem || "Failed to load user");
  }
};

const register = async (userInfo: IUserInfo): Promise<IUserInfo> => {
  const response: ApiResponse<IUserInfo, IError> = await client.post(
    "/users",
    userInfo
  );
  if (response.ok && response.data) {
    return response.data;
  } else {
    throw new Error(response.problem || "Failed to register user");
  }
};

export default {
  getUsers,
  getUserById,
  register,
};
