import { ApiResponse } from "apisauce";
import client from "./client";
import { ICategory, IError } from "../types/intefaces";

const ENDPOINT = "/categories";

const getCategories = async (): Promise<ICategory[]> => {
  const response: ApiResponse<ICategory[], IError> = await client.get(ENDPOINT);

  if (response.ok && response.data) {
    return response.data;
  } else {
    throw new Error(response.problem || "Failed to load categories");
  }
};

export default {
  getCategories,
};
