const express = require("express")
const { ApolloServer } = require("apollo-server-express")
const cors = require("cors")
const mongoose = require("mongoose")
const dotenv = require("dotenv")
const jwt = require("jsonwebtoken")
const typeDefs = require("./typeDefs")
const resolvers = require("./resolvers")
const User = require("./models/User")

dotenv.config()

const app = express()

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// CORS configuration
const corsOptions = {
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true
}

app.use(cors(corsOptions))

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production"

if (!process.env.JWT_SECRET) {
  console.warn("⚠️  WARNING: JWT_SECRET not set in environment variables. Using default (not secure for production!)")
}

async function getUserFromToken(token) {
  try {
    if (!token) return null
    const decoded = jwt.verify(token, JWT_SECRET)
    const user = await User.findById(decoded.id).select("-password")
    return user
  } catch (error) {
    return null
  }
}

const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: async ({ req }) => {
    const token = req.headers.authorization?.replace("Bearer ", "") || null
    const user = await getUserFromToken(token)
    return { user }
  },
  introspection: process.env.NODE_ENV !== "production",
  playground: process.env.NODE_ENV !== "production",
  cache: "bounded",
  persistedQueries: false
})

async function start() {
  await server.start()
  server.applyMiddleware({ app, path: "/graphql" })

  const mongoUrl = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/ultraship_test"

  if (!process.env.MONGO_URL) {
    console.warn("⚠️  WARNING: MONGO_URL not set in environment variables. Using default local MongoDB.")
  }

  await mongoose.connect(mongoUrl)

  console.log("✅ Connected to MongoDB")

  const port = process.env.PORT || 4000
  const nodeEnv = process.env.NODE_ENV || "development"

  app.listen(port, () => {
    console.log(`🚀 GraphQL server ready at http://localhost:${port}${server.graphqlPath}`)
    console.log(`📦 Environment: ${nodeEnv}`)
  })
}

start().catch(err => {
  console.error(err)
  process.exit(1)
})


