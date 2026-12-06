import { useState, useEffect } from 'react'
import './App.css'
import ProcessingDemo from './components/ProcessingDemo'

const App = () => {
  const [status, setStatus] = useState('disconnected')
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('flagship107-theme') || 'dark'
    } catch {
      return 'dark'
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.body.dataset.theme = theme
    try {
      localStorage.setItem('flagship107-theme', theme)
    } catch {
      // Theme still works for the current session when storage is unavailable.
    }
  }, [theme])

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await fetch('http://localhost:8000/health')
        const data = await response.json()
        setStatus(data.status)
      } catch (error) {
        setStatus('error')
        console.error('Backend connection failed:', error)
      }
    }
    checkBackend()
    const interval = setInterval(checkBackend, 30000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="app-container" data-theme={theme}>
      <button
        className="theme-switch"
        type="button"
        onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      >
        <span className="theme-switch-icon" aria-hidden="true">{theme === 'dark' ? '☼' : '☾'}</span>
        <span>{theme === 'dark' ? 'LIGHT MODE' : 'DARK MODE'}</span>
      </button>
      {status === 'error' && (
        <div className="backend-warning">
          Backend connection failed. Ensure the server is running on port 8000.
        </div>
      )}
      <ProcessingDemo backendStatus={status} />
    </div>
  )
}

export default App
