import { gql } from "@apollo/client"

export const EMPLOYEES_QUERY = gql`
  query Employees(
    $filter: EmployeeFilter
    $pagination: PaginationInput
    $sort: SortInput
  ) {
    employees(filter: $filter, pagination: $pagination, sort: $sort) {
      employees {
        id
        name
        age
        className
        subjects
        attendance
        flagged
      }
      totalCount
      page
      pageSize
      totalPages
    }
  }
`

export const CREATE_EMPLOYEE = gql`
  mutation CreateEmployee($input: EmployeeInput!) {
    createEmployee(input: $input) {
      id
      name
      age
      className
      subjects
      attendance
      flagged
    }
  }
`

export const UPDATE_EMPLOYEE = gql`
  mutation UpdateEmployee($id: ID!, $input: EmployeeInput!) {
    updateEmployee(id: $id, input: $input) {
      id
      name
      age
      className
      subjects
      attendance
      flagged
    }
  }
`

export const DELETE_EMPLOYEE = gql`
  mutation DeleteEmployee($id: ID!) {
    deleteEmployee(id: $id)
  }
`

export const LOGIN_MUTATION = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      token
      user {
        id
        email
        role
      }
    }
  }
`

export const ME_QUERY = gql`
  query Me {
    me {
      id
      email
      role
    }
  }
`


