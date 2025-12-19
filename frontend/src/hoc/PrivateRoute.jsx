import { Navigate } from "react-router-dom"

function PrivateRoute({ children, requiredRole = null }) {
  const user = JSON.parse(localStorage.getItem("user") || "null")
  const token = localStorage.getItem("token")

  // Check if user is authenticated
  if (!user || !token) {
    return <Navigate to="/login" replace />
  }

  // Check if specific role is required
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

export default PrivateRoute

