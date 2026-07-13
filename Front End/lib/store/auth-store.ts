import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface AuthUser {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'admin' | 'user' | 'viewer'
}

interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean
  token: string | null
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  setUser: (user: AuthUser | null) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      token: null,

      login: async (email: string, password: string) => {
        set({ isLoading: true })
        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 1000))

          const mockUser: AuthUser = {
            id: '1',
            email,
            name: email.split('@')[0],
            avatar: `https://avatar.vercel.sh/${email}`,
            role: 'user',
          }

          set({
            user: mockUser,
            isAuthenticated: true,
            token: 'mock_token_' + Date.now(),
          })
        } finally {
          set({ isLoading: false })
        }
      },

      signup: async (email: string, password: string, name: string) => {
        set({ isLoading: true })
        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 1000))

          const mockUser: AuthUser = {
            id: '1',
            email,
            name,
            avatar: `https://avatar.vercel.sh/${email}`,
            role: 'user',
          }

          set({
            user: mockUser,
            isAuthenticated: true,
            token: 'mock_token_' + Date.now(),
          })
        } finally {
          set({ isLoading: false })
        }
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          token: null,
        })
      },

      setUser: (user) => {
        set({
          user,
          isAuthenticated: !!user,
        })
      },
    }),
    {
      name: 'auth-store',
      skipHydration: true,
    }
  )
)
