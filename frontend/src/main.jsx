import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import {
  ApolloClient,
  InMemoryCache,
  ApolloProvider,
  createHttpLink,
  from
} from "@apollo/client"
import { setContext } from "@apollo/client/link/context"
import { onError } from "@apollo/client/link/error"
import { toast } from "react-toastify"
import App from "./App"
import "./styles.css"

const httpLink = createHttpLink({
  uri: "https://new-project-requirement.vercel.app/graphql"
})

const authLink = setContext((_, { headers }) => {
  const token = localStorage.getItem("token")
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : ""
    }
  }
})

// Error link to show toast notifications on API errors
const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message, locations, path, extensions }) => {
      // Show toast error for each GraphQL error
      const errorMessage = extensions?.code === "UNAUTHENTICATED"
        ? "Session expired. Please login again."
        : message || "An error occurred"

      toast.error(errorMessage)

      // If unauthorized, clear token and redirect to login
      if (extensions?.code === "UNAUTHENTICATED" || extensions?.code === "FORBIDDEN") {
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        window.location.href = "/login"
      }
    })
  }

  if (networkError) {
    // Show toast error for network errors
    const errorMessage = networkError.message || "Network error. Please check your connection."
    toast.error(errorMessage)

    // If 401 or 403, clear token and redirect
    if (networkError.statusCode === 401 || networkError.statusCode === 403) {
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      window.location.href = "/login"
    }
  }
})

const client = new ApolloClient({
  link: from([errorLink, authLink, httpLink]),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      errorPolicy: "all"
    },
    query: {
      errorPolicy: "all"
    },
    mutate: {
      errorPolicy: "all"
    }
  }
})

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ApolloProvider client={client}>
        <App />
      </ApolloProvider>
    </BrowserRouter>
  </React.StrictMode>
)


