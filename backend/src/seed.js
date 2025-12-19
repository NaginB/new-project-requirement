const mongoose = require("mongoose")
const dotenv = require("dotenv")
const Employee = require("./models/Employee")
const User = require("./models/User")

dotenv.config()

async function run() {
  const mongoUrl = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/ultraship_test"
  await mongoose.connect(mongoUrl, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })

  console.log("Clearing existing data...")
  // Clear all existing data first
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
  process.exit(0)
}

run().catch(err => {
  console.error(err)
  process.exit(1)
})


