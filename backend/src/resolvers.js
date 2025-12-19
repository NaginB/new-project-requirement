const Employee = require("./models/Employee")
const User = require("./models/User")
const jwt = require("jsonwebtoken")
const { AuthenticationError, ForbiddenError } = require("apollo-server-express")
const dotenv = require("dotenv")

dotenv.config()

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production"

if (!process.env.JWT_SECRET) {
  console.warn("⚠️  WARNING: JWT_SECRET not set in environment variables. Using default (not secure for production!)")
}

function getUserId(context) {
  if (!context.user) {
    throw new AuthenticationError("Authentication required")
  }
  return context.user.id
}

function requireRole(context, allowedRoles) {
  const user = context.user
  if (!user) {
    throw new AuthenticationError("Authentication required")
  }
  if (!allowedRoles.includes(user.role)) {
    throw new ForbiddenError("Insufficient permissions")
  }
}

function buildFilter(filter) {
  if (!filter) return {}
  const query = {}
  if (filter.className) {
    query.className = filter.className
  }
  if (filter.minAge || filter.maxAge) {
    query.age = {}
    if (filter.minAge) {
      query.age.$gte = filter.minAge
    }
    if (filter.maxAge) {
      query.age.$lte = filter.maxAge
    }
  }
  if (filter.text) {
    const regex = new RegExp(filter.text, "i")
    query.$or = [{ name: regex }, { className: regex }]
  }
  return query
}

function buildSort(sort) {
  if (!sort) return { name: 1 }
  const order = sort.order === "DESC" ? -1 : 1
  const fieldMap = {
    name: "name",
    age: "age",
    className: "className",
    attendance: "attendance",
    createdAt: "createdAt"
  }
  return { [fieldMap[sort.field] || "name"]: order }
}

// Helper function to transform _id to id
function transformEmployee(employee) {
  if (!employee) return null
  return {
    ...employee,
    id: employee._id ? employee._id.toString() : employee.id
  }
}

const resolvers = {
  Employee: {
    id: (parent) => {
      // Map _id to id for GraphQL
      return parent._id ? parent._id.toString() : parent.id
    }
  },
  User: {
    id: (parent) => {
      // Map _id to id for GraphQL
      return parent._id ? parent._id.toString() : parent.id
    }
  },
  Query: {
    employees: async (_, { filter, pagination, sort }, context) => {
      // Both admin and employee can view employees list
      const query = buildFilter(filter)
      const sortObj = buildSort(sort)

      const page = pagination?.page || 1
      const pageSize = Math.min(pagination?.pageSize || 10, 100) // Max 100 per page
      const skip = (page - 1) * pageSize

      const [employees, totalCount] = await Promise.all([
        Employee.find(query)
          .sort(sortObj)
          .skip(skip)
          .limit(pageSize)
          .lean(),
        Employee.countDocuments(query)
      ])

      // Transform employees to map _id to id
      const transformedEmployees = employees.map(transformEmployee)

      return {
        employees: transformedEmployees,
        totalCount,
        page,
        pageSize,
        totalPages: Math.ceil(totalCount / pageSize)
      }
    },
    employee: async (_, { id }, context) => {
      // Both admin and employee can view single employee
      const item = await Employee.findById(id).lean()
      return transformEmployee(item)
    },
    me: async (_, __, context) => {
      if (!context.user) {
        return null
      }
      // Transform user to ensure id field is present
      return {
        ...context.user,
        id: context.user._id ? context.user._id.toString() : context.user.id
      }
    }
  },
  Mutation: {
    createEmployee: async (_, { input }, context) => {
      // Only admin can create employees
      requireRole(context, ["ADMIN"])
      const created = await Employee.create(input)
      return transformEmployee(created.toObject())
    },
    updateEmployee: async (_, { id, input }, context) => {
      // Admin can update any, employee can only update their own (if we had employeeId field)
      // For now, let's allow both but restrict delete to admin only
      requireRole(context, ["ADMIN", "EMPLOYEE"])
      const updated = await Employee.findByIdAndUpdate(id, input, {
        new: true,
        runValidators: true
      })
      return transformEmployee(updated.toObject())
    },
    deleteEmployee: async (_, { id }, context) => {
      // Only admin can delete
      requireRole(context, ["ADMIN"])
      const res = await Employee.findByIdAndDelete(id)
      return !!res
    },
    login: async (_, { input }) => {
      const user = await User.findOne({ email: input.email.toLowerCase() })
      if (!user) {
        throw new AuthenticationError("Invalid email or password")
      }

      const isValid = await user.comparePassword(input.password)
      if (!isValid) {
        throw new AuthenticationError("Incorrect password. Please try again.")
      }

      const token = jwt.sign(
        { id: user._id.toString(), email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: "7d" }
      )

      return {
        token,
        user: {
          id: user._id ? user._id.toString() : user.id,
          email: user.email,
          role: user.role
        }
      }
    },
    register: async (_, { email, password, role }) => {
      const existing = await User.findOne({ email: email.toLowerCase() })
      if (existing) {
        throw new Error("User already exists")
      }

      const user = await User.create({
        email: email.toLowerCase(),
        password,
        role: role || "EMPLOYEE"
      })

      const token = jwt.sign(
        { id: user._id.toString(), email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: "7d" }
      )

      return {
        token,
        user: {
          id: user._id ? user._id.toString() : user.id,
          email: user.email,
          role: user.role
        }
      }
    }
  }
}

module.exports = resolvers


