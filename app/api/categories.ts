import { ApiResponse } from "apisauce";
import client from "./client";
import { ICategory, IError } from "../types/intefaces";

const ENDPOINT = "/categories";

const getCategories = (): Promise<ApiResponse<ICategory[], IError>> =>
  client.get(ENDPOINT);

export default {
  getCategories,
};
