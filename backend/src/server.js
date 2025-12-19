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

app.use(cors())

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production"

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
  introspection: true,
  playground: true
})

async function start() {
  await server.start()
  server.applyMiddleware({ app, path: "/graphql" })

  const mongoUrl = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/ultraship_test"

  await mongoose.connect(mongoUrl, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })

  const port = process.env.PORT || 4000
  app.listen(port, () => {
    console.log(`GraphQL server ready at http://localhost:${port}${server.graphqlPath}`)
  })
}

start().catch(err => {
  console.error(err)
  process.exit(1)
})


