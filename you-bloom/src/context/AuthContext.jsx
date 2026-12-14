import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'

export const AUTH_STORAGE_KEY = 'youbloom.phone'

const AuthContext = createContext(null)

function readSession() {
  try {
    return Boolean(window.localStorage.getItem(AUTH_STORAGE_KEY))
  } catch {
    return false
  }
}

function writeSession(phone) {
  try {
    if (phone) {
      window.localStorage.setItem(AUTH_STORAGE_KEY, phone)
    } else {
      window.localStorage.removeItem(AUTH_STORAGE_KEY)
    }
  } catch {
    // The session still works in memory when storage is unavailable.
  }
}

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(readSession)

  const login = useCallback((phone) => {
    writeSession(phone)
    setIsAuthenticated(true)
  }, [])

  const logout = useCallback(() => {
    writeSession(null)
    setIsAuthenticated(false)
  }, [])

  const value = useMemo(
    () => ({ isAuthenticated, login, logout }),
    [isAuthenticated, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider')
  }

  return context
}
