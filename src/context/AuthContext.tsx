import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { AuthContextValue, User } from '../types'

const AuthContext = createContext<AuthContextValue | undefined>(undefined)
const API = 'https://dummyjson.com'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('recipe-user')
    if (saved) { try { setUser(JSON.parse(saved) as User) } catch { localStorage.removeItem('recipe-user') } }
    setLoading(false)
  }, [])

  async function login(username: string, password: string) {
    const response = await fetch(`${API}/auth/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, expiresInMins: 60 }),
    })
    if (!response.ok) {
      const data = await response.json().catch(() => ({}))
      throw new Error(data.message || 'Login failed. Check your username and password.')
    }
    const data = await response.json() as User
    setUser(data)
    localStorage.setItem('recipe-user', JSON.stringify(data))
  }

  function logout() { setUser(null); localStorage.removeItem('recipe-user') }
  return <AuthContext.Provider value={{ user, isAuthenticated: Boolean(user), login, logout, loading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}