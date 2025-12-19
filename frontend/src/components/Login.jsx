import { useState } from "react"
import { useMutation } from "@apollo/client"
import { LOGIN_MUTATION } from "../api/employees"
import TextInput from "./base/TextInput"
import PrimaryButton from "./base/PrimaryButton"
import { toast } from "react-toastify"

function Login({ onLogin }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [login, { loading }] = useMutation(LOGIN_MUTATION)

  async function handleSubmit(e) {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }

    if (!email || !password) {
      toast.error("Please enter both email and password")
      return false
    }

    try {
      const result = await login({
        variables: {
          input: { email, password }
        }
      })

      if (result && result.data && result.data.login) {
        localStorage.setItem("token", result.data.login.token)
        localStorage.setItem("user", JSON.stringify(result.data.login.user))
        toast.success(`Welcome, ${result.data.login.user.email}!`)
        if (onLogin) {
          onLogin(result.data.login.user)
        }
      }
    } catch (error) {
      // Extract error message from GraphQL error
      const errorMessage = error.graphQLErrors?.[0]?.message ||
        error.networkError?.message ||
        error.message ||
        "Login failed. Please check your credentials."
      toast.error(errorMessage)
    }

    return false
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1 className="login-title">Employee Management</h1>
          <p className="login-subtitle">Sign in to continue</p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="field">
            <span className="field-label">Email</span>
            <TextInput
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@test.com"
              required
            />
          </div>
          <div className="field">
            <span className="field-label">Password</span>
            <TextInput
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <div className="login-hint">
            <p>Demo credentials:</p>
            <p>Admin: admin@test.com / admin123</p>
            <p>Employee: employee@test.com / employee123</p>
          </div>
          <PrimaryButton
            type="submit"
            label={loading ? "Signing in..." : "Sign in"}
            tone="primary"
            disabled={loading}
          />
        </form>
      </div>
    </div>
  )
}

export default Login

