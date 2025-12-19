import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Login from "../components/Login"

function LoginPage() {
  const navigate = useNavigate()

  useEffect(() => {
    // If token exists, navigate to dashboard
    const token = localStorage.getItem("token")
    const user = localStorage.getItem("user")
    if (token && user) {
      navigate("/dashboard", { replace: true })
    }
  }, [navigate])

  function handleLogin(userData) {
    navigate("/dashboard", { replace: true })
  }

  return <Login onLogin={handleLogin} />
}

export default LoginPage

