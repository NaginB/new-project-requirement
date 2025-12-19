const { gql } = require("apollo-server-express")

const typeDefs = gql`
  type Employee {
    id: ID!
    name: String!
    age: Int!
    className: String!
    subjects: [String!]!
    attendance: Float!
    flagged: Boolean!
  }

  type EmployeeConnection {
    employees: [Employee!]!
    totalCount: Int!
    page: Int!
    pageSize: Int!
    totalPages: Int!
  }

  enum SortField {
    name
    age
    className
    attendance
    createdAt
  }

  enum SortOrder {
    ASC
    DESC
  }

  input SortInput {
    field: SortField!
    order: SortOrder!
  }

  input EmployeeFilter {
    className: String
    minAge: Int
    maxAge: Int
    text: String
  }

  input PaginationInput {
    page: Int
    pageSize: Int
  }

  input EmployeeInput {
    name: String!
    age: Int!
    className: String!
    subjects: [String!]!
    attendance: Float!
    flagged: Boolean
  }

  type User {
    id: ID!
    email: String!
    role: UserRole!
  }

  enum UserRole {
    ADMIN
    EMPLOYEE
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  input LoginInput {
    email: String!
    password: String!
  }

  type Query {
    employees(
      filter: EmployeeFilter
      pagination: PaginationInput
      sort: SortInput
    ): EmployeeConnection!
    employee(id: ID!): Employee
    me: User
  }

  type Mutation {
    createEmployee(input: EmployeeInput!): Employee!
    updateEmployee(id: ID!, input: EmployeeInput!): Employee!
    deleteEmployee(id: ID!): Boolean!
    login(input: LoginInput!): AuthPayload!
    register(email: String!, password: String!, role: UserRole!): AuthPayload!
  }
`

module.exports = typeDefs


