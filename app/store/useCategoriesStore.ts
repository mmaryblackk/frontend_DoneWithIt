import { create } from "zustand";
import categoriesAPI from "../api/categories";
import { ICategory } from "../types/intefaces";

interface ICategoriesState {
  categories: ICategory[];
  loading: boolean;
  error: string | null;
  loadCategories: () => Promise<void>;
}

export const useCategoriesStore = create<ICategoriesState>((set) => ({
  categories: [],
  loading: false,
  error: null,
  loadCategories: async () => {
    try {
      set({ loading: true, error: null });

      const categories = await categoriesAPI.getCategories();

      set({ categories, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
}));
