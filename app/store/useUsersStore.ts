import { create } from "zustand";
import userAPI from "../api/users";
import { IUser, IUserInfo } from "../types/intefaces";

interface IUserState {
  users: IUser[];
  currentUser: IUser | null;
  loading: boolean;
  error: string | null;

  loadUsers: () => Promise<void>;
  loadUserById: (id: string) => Promise<void>;
  registerUser: (userInfo: IUserInfo) => Promise<void>;
}

export const useUsersStore = create<IUserState>((set, get) => ({
  users: [],
  currentUser: null,
  loading: false,
  error: null,

  loadUsers: async () => {
    try {
      set({ loading: true, error: null });
      const users = await userAPI.getUsers();
      set({ users, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  loadUserById: async (userId: string) => {
    try {
      set({ loading: true, error: null });
      const user = await userAPI.getUserById(userId);
      set({ currentUser: user, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  registerUser: async (userInfo: IUserInfo) => {
    try {
      set({ loading: true, error: null });
      const newUser = await userAPI.register(userInfo);
      set({ users: [newUser as IUser, ...get().users], loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
}));
