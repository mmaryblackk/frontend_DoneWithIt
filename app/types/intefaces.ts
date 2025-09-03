import { ComponentProps } from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export interface IListingRequest {
  _id: string;
  title: string;
  price: number;
  description?: string;
  images: IImage[];
  categoryId: string;
  userId: string;
  location?: ILocation;
}

export interface IListingResponse {
  _id: string;
  title: string;
  price: number;
  description?: string;
  category: {
    _id: string;
    name: string;
  };
  user: {
    _id: string;
    email: string;
    name: string;
  };
  images: IImage[];
  location?: ILocation;
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
  password: string;
  avatarUrl: string | null;
}

export interface IUserInfo {
  name: string;
  email: string;
  password: string;
}

export interface ICategory {
  _id: string;
  name: string;
  icon: ComponentProps<typeof MaterialCommunityIcons>["name"];
  backgroundColor: string;
  color: string;
}

export interface IMessage {
  _id: string;
  listingId: string;
  fromUserId: string;
  toUserId: string;
  content: string;
}

export interface ILocation {
  latitude: number;
  longitude: number;
}

export interface IImage {
  url: string;
  thumbnailUrl: string;
}

export interface IError {
  error: string;
}
