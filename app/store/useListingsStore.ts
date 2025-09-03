import { create } from "zustand";
import listingsAPI from "../api/listings";
import { IListingRequest, IListingResponse } from "../types/intefaces";

interface IListingsState {
  listings: IListingResponse[];
  loading: boolean;
  error: string | null;
  loadListings: () => Promise<void>;
  addListing: (listing: IListingRequest) => Promise<void>;
}

export const useListingsStore = create<IListingsState>((set, get) => ({
  listings: [],
  loading: false,
  error: null,
  loadListings: async () => {
    try {
      set({ loading: true, error: null });

      const listings = await listingsAPI.getListings();

      set({ listings, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  addListing: async (listing: IListingRequest) => {
    try {
      set({ loading: true, error: null });
      const newListing = await listingsAPI.addListing(listing);
      set({
        listings: [newListing.data as IListingResponse, ...get().listings],
        loading: false,
      });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
}));
