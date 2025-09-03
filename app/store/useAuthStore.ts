import { create } from "zustand";
import authAPI from "../api/auth";

interface IAuthState {
  token: string | null;
  loading: boolean;
  error: string | null;

  loginUser: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<IAuthState>((set) => ({
  token: null,
  loading: false,
  error: null,

  loginUser: async (email: string, password: string) => {
    try {
      set({ loading: true, error: null });
      const token = await authAPI.login(email, password);
      set({ token, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  logout: () => {
    set({ token: null });
  },
}));
