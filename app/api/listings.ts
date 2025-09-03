import { ApiResponse } from "apisauce";
import { IError, IListingRequest, IListingResponse } from "../types/intefaces";
import client from "./client";

const ENDPOINT = "/listings";

const getListings = async (): Promise<IListingResponse[]> => {
  const response: ApiResponse<IListingResponse[], IError> = await client.get(
    ENDPOINT
  );

  if (response.ok && response.data) {
    return response.data;
  } else {
    throw new Error(response.problem || "Failed to load listings");
  }
};

const getListingById = async (listingId: string): Promise<IListingResponse> => {
  const response: ApiResponse<IListingResponse, IError> = await client.get(
    `${ENDPOINT}/${listingId}`
  );
  if (response.ok && response.data) {
    return response.data;
  } else {
    throw new Error(response.problem || "Failed to load listing");
  }
};

const addListing = async (listing: IListingRequest) => {
  const data = new FormData();

  data.append("title", listing.title);
  data.append("price", listing.price.toString());
  data.append("categoryId", listing.categoryId.toString());

  if (listing.description) data.append("description", listing.description);

  if (listing.location) {
    data.append("latitude", listing.location.latitude.toString());
    data.append("longitude", listing.location.longitude.toString());
  }

  listing.images.forEach((img, i) => {
    data.append("images", {
      uri: img.url,
      name: `image${i}.jpg`,
      type: "image/jpeg",
    } as any);
  });

  return client.post("/listings", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export default {
  getListings,
  getListingById,
  addListing,
};
