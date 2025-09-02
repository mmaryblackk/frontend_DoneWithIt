import { ApiResponse } from "apisauce";
import client from "./client";
import { IError, IUser } from "../types/intefaces";

const ENDPOINT = "/users";

const getUsers = (): Promise<ApiResponse<IUser[], IError>> =>
  client.get(ENDPOINT);

const getUserById = (id: string): Promise<ApiResponse<IUser, IError>> =>
  client.get(`${ENDPOINT}/${id}`);

const register = (userInfo: IUser): Promise<ApiResponse<IUser, IError>> =>
  client.post("/users", userInfo);

export default {
  getUsers,
  getUserById,
  register,
};
