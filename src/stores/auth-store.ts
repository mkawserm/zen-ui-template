import { useEffect, useState } from 'react'
import { create } from 'zustand'


const AUTH_STORAGE_KEY = 'global.auth'

export interface AuthUser {
  email: string
  fullName: string
  firstName: string
  lastName: string
  photoUrl: string
  username: string
  mobileNumber: string
  roles: string[]

  // tokens
  bearer: string
  accessToken: string
  refreshToken: string
  accessTokenExpiry: number
  refreshTokenExpiry: number
}

export interface AuthState {
  user: AuthUser | null
  setUser: (user: AuthUser) => void
  sync: () => void
  reset: () => void
  isAuthenticated: () => boolean
  isAccessTokenExpired: () => boolean
  isRefreshTokenExpired: () => boolean
}


export function getGlobalAuth() {
  return localStorage.getItem(AUTH_STORAGE_KEY);
}


export function setGlobalAuth(value: string) {
  localStorage.setItem(AUTH_STORAGE_KEY, value);
  window.dispatchEvent(new CustomEvent(`localStorage:${AUTH_STORAGE_KEY}`, { detail: value }));
}


export function removeGlobalAuth() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
  window.dispatchEvent(new CustomEvent(`localStorage:${AUTH_STORAGE_KEY}`, { detail: null }));
}


export function useGlobalAuthStore() {
  const [authValue, setAuthValue] = useState(() => { return getGlobalAuth(); });

  useEffect(() => {
    // Listen to changes from other tabs
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === AUTH_STORAGE_KEY) { // Only listen to specific key
        setAuthValue(e.newValue);
      }
    };

    // Listen to changes from same tab
    const handleLocalChange = () => {
      setAuthValue(getGlobalAuth());
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener(`localStorage:${AUTH_STORAGE_KEY}`, handleLocalChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener(`localStorage:${AUTH_STORAGE_KEY}`, handleLocalChange);
    };
  }, [AUTH_STORAGE_KEY]);

  return authValue;
}

export const useGlobalAuth = create<AuthState>()((set, get) => {
  const authValue = getGlobalAuth()
  const localUser = authValue ? JSON.parse(authValue) : null

  return {
    user: localUser,

    setUser: (user) =>
      set((state) => {
        return { ...state, user }
      }),

    sync: () => {
      const authValue = getGlobalAuth()
      if (authValue) {
        set((state) => {
          return { ...state, user: JSON.parse(authValue) }
        })
      } else {
        set((state) => {
          return { ...state, user: null }
        })
      }
    },

    reset: () =>
      set((state) => {
        return { ...state, user: null }
      }),

    isAuthenticated: (): boolean => {
      const user = get().user
      if (!user) return false
      return user.refreshTokenExpiry > Math.floor(Date.now() / 1000)
    },

    isAccessTokenExpired: (): boolean => {
      const user = get().user
      if (!user) return true
      return user.accessTokenExpiry < Math.floor(Date.now() / 1000)
    },

    isRefreshTokenExpired: (): boolean => {
      const user = get().user
      if (!user) return true
      return user.refreshTokenExpiry < Math.floor(Date.now() / 1000)
    },
  }
})
