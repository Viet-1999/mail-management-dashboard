import { create } from "zustand";
import { persist } from "zustand/middleware";
import toast from "react-hot-toast";
import { AuthState } from "@/types";
import { generateToken } from "@/services/authService";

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
          // Generate JWT token using the backend token service
          // Note: Password is not used for JWT generation, but we keep it for future validation
          const tokenResponse = await generateToken(username);

          // Store token in localStorage
          localStorage.setItem("james_auth_token", tokenResponse.token);

          // Update auth state
          set({
            isAuthenticated: true,
            username: tokenResponse.userEmail,
            token: tokenResponse.token,
            isLoading: false,
          });

          toast.success(`Welcome, ${tokenResponse.userEmail}!`);
        } catch (error) {
          set({ isLoading: false });
          const errorMessage =
            error instanceof Error
              ? error.message
              : "Login failed. Please check your credentials and ensure the token service is running.";
          toast.error(errorMessage);
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      logout: () => {
        localStorage.removeItem("james_auth_token");

        set({
          isAuthenticated: false,
          username: undefined,
          token: undefined,
        });

        toast.success("Logged out successfully");
      },
    }),
    {
      name: "james-auth",
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        username: state.username,
        token: state.token,
      }),
    }
  )
);
