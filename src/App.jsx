import { useState, useEffect } from 'react'
import { useAuth } from './hooks/useAuth.js'
import Navbar from './components/Navbar.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import LoadingSpinner from './components/LoadingSpinner.jsx'

function App() {
  const [currentPage, setCurrentPage] = useState('login')
  const {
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
  } = useAuth()

  useEffect(() => {
    if (!initializing) {
      if (isAuthenticated) {
        setCurrentPage('dashboard')
      } else if (currentPage === 'dashboard') {
        setCurrentPage('login')
      }
    }
  }, [isAuthenticated, initializing, currentPage])

  const handleLogin = async (formData) => {
    const result = await login(formData)
    if (result.success) {
      setCurrentPage('dashboard')
    }
  }

  const handleRegister = async (formData) => {
    const result = await register(formData)
    if (result.success) {
      setTimeout(() => setCurrentPage('login'), 2000)
    }
    return result
  }

  const handleLogout = async () => {
    const result = await logout()
    if (result.success) {
      setCurrentPage('login')
    }
  }

  if (initializing) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <LoadingSpinner message="Checking authentication..." />
      </div>
    )
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'register':
        return (
          <Register
            onRegister={handleRegister}
            onNavigateToLogin={() => setCurrentPage('login')}
            loading={loading}
            error={error}
            success={success}
            clearMessages={clearMessages}
          />
        )
      case 'dashboard':
        return isAuthenticated ? (
          <Dashboard user={user} onRefresh={getCurrentUser} loading={loading} />
        ) : (
          <Login
            onLogin={handleLogin}
            onNavigateToRegister={() => setCurrentPage('register')}
            loading={loading}
            error={error}
            success={success}
            clearMessages={clearMessages}
          />
        )
      case 'login':
      default:
        return (
          <Login
            onLogin={handleLogin}
            onNavigateToRegister={() => setCurrentPage('register')}
            loading={loading}
            error={error}
            success={success}
            clearMessages={clearMessages}
          />
        )
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar user={isAuthenticated ? user : null} onLogout={handleLogout} loading={loading} />
      <main>{renderPage()}</main>
    </div>
  )
}

export default App