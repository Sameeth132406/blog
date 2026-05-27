import { create } from 'zustand';
import api from '@/lib/axios';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  profileImage: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  checkAuth: () => Promise<void>;
  setUser: (user: User | null) => void;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  checkAuth: async () => {
    try {
      const res = await api.get('/auth/me');
      set({ user: res.data.user, isAuthenticated: true, isLoading: false });
    } catch (error) {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  logout: async () => {
    try {
      await api.get('/auth/logout');
      set({ user: null, isAuthenticated: false });
    } catch (error) {
      console.error(error);
    }
  },
}));
