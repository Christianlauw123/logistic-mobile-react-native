import { create } from "zustand"
import { apiClient } from "../api-client"
import { User } from "../user/user.model"
import { AuthStore, LoginInput } from "./auth.model"



const useAuthStore = create<AuthStore>()((set, get) => ({
  user: null,
  isAuthChecked: false,
  setUser: (user) => set({ user }),
  setIsAuthChecked: (value) => set({ isAuthChecked: value }),
  isAuthenticated: () => get().user !== null,
}))

async function login(input: LoginInput) {
    const response = await apiClient.post<{ user: User; message: string }>("/auth/login", input)
    return response.data.user
}

async function getMe() {
  const response = await apiClient.get<{ user: User }>("/auth/me")

  return response.data.user
}

async function logout() {
    await apiClient.post("/auth/logout")
}

export { getMe, login, logout, useAuthStore }

