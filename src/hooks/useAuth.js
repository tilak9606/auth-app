import { useState, useCallback, useEffect } from 'react'

const API_BASE = 'https://api.freeapi.app/api/v1/users'

const getToken = () => localStorage.getItem('accessToken')

const setToken = (token) => {
  if (token) {
    localStorage.setItem('accessToken', token)
  } else {
    localStorage.removeItem('accessToken')
  }
}

export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [initializing, setInitializing] = useState(true)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const clearMessages = useCallback(() => {
    setError(null)
    setSuccess(null)
  }, [])

  const getHeaders = useCallback((includeContentType = true) => {
    const headers = {}
    if (includeContentType) {
      headers['Content-Type'] = 'application/json'
    }
    const token = getToken()
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
    return headers
  }, [])

  const register = useCallback(async (formData) => {
    setLoading(true)
    clearMessages()

    try {
      const response = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.message ||
          result.error?.message ||
          `Registration failed (${response.status})`
        )
      }

      if (!result.success) {
        throw new Error(result.message || 'Registration failed')
      }

      setSuccess('Account created successfully! Please log in.')
      return { success: true, data: result.data }
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }, [clearMessages])

  const login = useCallback(async (formData) => {
    setLoading(true)
    clearMessages()

    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // NO credentials: 'include' — CORS wildcard blocks it
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.message ||
          result.error?.message ||
          `Login failed (${response.status})`
        )
      }

      if (!result.success) {
        throw new Error(result.message || 'Login failed')
      }

      const accessToken = result.data?.accessToken || result.data?.token
      if (accessToken) {
        setToken(accessToken)
      }
      const userData = result.data?.user || result.data
      setUser(userData)
      setIsAuthenticated(true)
      setSuccess('Welcome back! Login successful.')
      return { success: true, data: userData }
    } catch (err) {
      setError(err.message)
      setUser(null)
      setIsAuthenticated(false)
      setToken(null)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }, [clearMessages])

  const logout = useCallback(async () => {
    setLoading(true)
    clearMessages()

    try {
      const response = await fetch(`${API_BASE}/logout`, {
        method: 'POST',
        headers: getHeaders(false), // Send auth header, no Content-Type needed
        // NO credentials: 'include'
      })

      const result = await response.json()
      setToken(null)
      setUser(null)
      setIsAuthenticated(false)

      if (!response.ok) {
        throw new Error(
          result.message ||
          result.error?.message ||
          `Logout failed (${response.status})`
        )
      }

      setSuccess('You have been logged out successfully.')
      return { success: true }
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }, [clearMessages, getHeaders])

  const getCurrentUser = useCallback(async () => {
    setLoading(true)
    clearMessages()

    const token = getToken()
    if (!token) {
      setUser(null)
      setIsAuthenticated(false)
      setLoading(false)
      return { success: false, data: null }
    }

    try {
      const response = await fetch(`${API_BASE}/current-user`, {
        method: 'GET',
        headers: getHeaders(false), 
      })

      const result = await response.json()

      if (!response.ok) {
        if (response.status === 401) {
          // Token expired or invalid
          setToken(null)
          setUser(null)
          setIsAuthenticated(false)
          return { success: false, data: null }
        }
        throw new Error(
          result.message ||
          result.error?.message ||
          `Failed to fetch user (${response.status})`
        )
      }

      if (!result.success) {
        throw new Error(result.message || 'Failed to fetch user')
      }

      setUser(result.data)
      setIsAuthenticated(true)
      return { success: true, data: result.data }
    } catch (err) {
      setError(err.message)
      setUser(null)
      setIsAuthenticated(false)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }, [clearMessages, getHeaders])

  useEffect(() => {
    const checkAuth = async () => {
      setInitializing(true)
      await getCurrentUser()
      setInitializing(false)
    }

    checkAuth()
  }, [])

  return {
    user,
    loading,
    initializing,
    error,
    success,
    isAuthenticated,
    register,
    login,
    logout,
    getCurrentUser,
    clearMessages,
  }
}