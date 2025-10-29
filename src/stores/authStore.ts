import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';
import { AuthState } from '@/types';

interface AuthStore extends AuthState {
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      username: undefined,
      token: undefined,
      isLoading: false,

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      login: async (username: string, password: string) => {
        set({ isLoading: true });
        
        try {
          // For now, we'll use a simple localStorage-based auth
          // In a real implementation, you would validate credentials with James
          // Since James WebAdmin doesn't have a login endpoint, we'll simulate auth
          
          // Store credentials (in production, this should be properly secured)
          const authData = {
            username,
            password,
            timestamp: Date.now(),
          };
          
          localStorage.setItem('james_credentials', JSON.stringify(authData));
          
          set({
            isAuthenticated: true,
            username,
            token: btoa(`${username}:${password}`), // Basic auth token
            isLoading: false,
          });
          
          toast.success(`Welcome, ${username}!`);
        } catch (error) {
          set({ isLoading: false });
          toast.error('Login failed. Please check your credentials.');
          throw error;
        }
      },

      logout: () => {
        localStorage.removeItem('james_credentials');
        localStorage.removeItem('james_auth_token');
        localStorage.removeItem('james_username');
        
        set({
          isAuthenticated: false,
          username: undefined,
          token: undefined,
        });
        
        toast.success('Logged out successfully');
      },
    }),
    {
      name: 'james-auth',
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        username: state.username,
        token: state.token,
      }),
    }
  )
);
