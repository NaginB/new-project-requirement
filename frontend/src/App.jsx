import { useState, useEffect } from "react"
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import Layout from "./components/Layout"
import TopBar from "./components/TopBar"
import SideMenu from "./components/SideMenu"
import PrivateRoute from "./hoc/PrivateRoute"
import LoginPage from "./pages/LoginPage"
import Dashboard from "./pages/Dashboard"
import Employees from "./pages/Employees"
import Reports from "./pages/Reports"
import Admin from "./pages/Admin"
import Help from "./pages/Help"

function App() {
  const [user, setUser] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
      } else {
      setUser(null)
    }
  }, [location.pathname])

  function handleLogout() {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    setUser(null)
    navigate("/login")
  }

  // Don't show layout for login page
  if (location.pathname === "/login" || !user) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  return (
    <Layout
      sidebarVisible={sidebarOpen}
      sidebar={
        <SideMenu
          onToggle={() => setSidebarOpen(v => !v)}
          userRole={user.role}
        />
      }
      header={
        <TopBar
          onToggleMenu={() => setSidebarOpen(v => !v)}
          user={user}
          onLogout={handleLogout}
        />
      }
    >
      <Routes>
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/employees"
          element={
            <PrivateRoute>
              <Employees />
            </PrivateRoute>
          }
        />
        <Route
          path="/employees/:view"
          element={
            <PrivateRoute>
              <Employees />
            </PrivateRoute>
          }
      />
        <Route
          path="/reports/:type"
          element={
            <PrivateRoute>
              <Reports />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/:section"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <Admin />
            </PrivateRoute>
          }
        />
        <Route
          path="/help"
          element={
            <PrivateRoute>
              <Help />
            </PrivateRoute>
          }
        />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
      <ToastContainer position="top-right" />
    </Layout>
  )
}

export default App
