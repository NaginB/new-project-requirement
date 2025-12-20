const express = require("express")
const { ApolloServer } = require("apollo-server-express")
const cors = require("cors")
const mongoose = require("mongoose")
const dotenv = require("dotenv")
const jwt = require("jsonwebtoken")
const typeDefs = require("./typeDefs")
const resolvers = require("./resolvers")
const User = require("./models/User")
const Employee = require("./models/Employee")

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

// Seed function
async function seedDatabase() {
  try {
    console.log("Clearing existing data...")
    await Employee.deleteMany({})
    await User.deleteMany({})
    console.log("All existing data cleared.")

    // Create default users
    const adminUser = await User.create({
      email: "admin@test.com",
      password: "admin123",
      role: "ADMIN"
    })

    const employeeUser = await User.create({
      email: "employee@test.com",
      password: "employee123",
      role: "EMPLOYEE"
    })

    console.log("Created users:")
    console.log("Admin: admin@test.com / admin123")
    console.log("Employee: employee@test.com / employee123")

    // Create sample employees
    const sample = [
      {
        name: "Aarav Mehta",
        age: 24,
        className: "Engineering",
        subjects: ["Node.js", "React", "GraphQL"],
        attendance: 96.5,
        flagged: false
      },
      {
        name: "Diya Sharma",
        age: 22,
        className: "Design",
        subjects: ["UX", "UI", "Prototyping"],
        attendance: 92.2,
        flagged: false
      },
      {
        name: "Karan Patel",
        age: 26,
        className: "Engineering",
        subjects: ["Java", "Spring", "Microservices"],
        attendance: 88.9,
        flagged: false
      },
      {
        name: "Meera Iyer",
        age: 23,
        className: "QA",
        subjects: ["Automation", "API Testing", "Performance"],
        attendance: 94.1,
        flagged: false
      },
      {
        name: "Tanvi Rao",
        age: 25,
        className: "Product",
        subjects: ["Roadmapping", "Analytics", "Stakeholder Management"],
        attendance: 90.3,
        flagged: false
      },
      {
        name: "Rohan Kumar",
        age: 27,
        className: "Engineering",
        subjects: ["Python", "Django", "PostgreSQL"],
        attendance: 95.2,
        flagged: false
      },
      {
        name: "Ananya Singh",
        age: 24,
        className: "Design",
        subjects: ["Figma", "Illustration", "Branding"],
        attendance: 91.8,
        flagged: false
      },
      {
        name: "Vikram Desai",
        age: 28,
        className: "Engineering",
        subjects: ["AWS", "Docker", "Kubernetes"],
        attendance: 89.5,
        flagged: false
      },
      {
        name: "Priya Nair",
        age: 23,
        className: "QA",
        subjects: ["Manual Testing", "Bug Tracking", "Test Planning"],
        attendance: 93.7,
        flagged: false
      },
      {
        name: "Arjun Menon",
        age: 26,
        className: "Product",
        subjects: ["User Research", "Data Analysis", "Product Strategy"],
        attendance: 92.1,
        flagged: false
      }
    ]

    await Employee.insertMany(sample)
    console.log(`Created ${sample.length} employees`)
    console.log("Seed complete")
    
    return {
      success: true,
      message: "Database seeded successfully",
      usersCreated: 2,
      employeesCreated: sample.length
    }
  } catch (error) {
    console.error("Seed error:", error)
    throw error
  }
}

// Seed API endpoint
app.post("/api/seed", async (req, res) => {
  try {
    const { password } = req.body

    if (!password) {
      return res.status(400).json({
        success: false,
        message: "Password is required"
      })
    }

    if (password !== "2204") {
      return res.status(401).json({
        success: false,
        message: "Invalid password"
      })
    }

    const result = await seedDatabase()
    
    res.json({
      success: true,
      message: "Database seeded successfully",
      data: result
    })
  } catch (error) {
    console.error("Seed API error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to seed database",
      error: error.message
    })
  }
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
    console.log(`🌱 Seed API available at http://localhost:${port}/api/seed`)
    console.log(`📦 Environment: ${nodeEnv}`)
  })
}

start().catch(err => {
  console.error(err)
  process.exit(1)
})


