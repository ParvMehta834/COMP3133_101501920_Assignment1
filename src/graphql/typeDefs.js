const { gql } = require("apollo-server-express");

module.exports = gql`
  scalar JSON

  type ApiResponse {
    success: Boolean!
    message: String!
    data: JSON
    error: JSON
  }

  input SignupInput {
    username: String!
    email: String!
    password: String!
  }

  input LoginInput {
    login: String!       # username OR email
    password: String!
  }

  input EmployeeInput {
    first_name: String
    last_name: String
    email: String
    gender: String
    designation: String
    salary: Float
    date_of_joining: String
    department: String
    employee_photo: String
  }

  input EmployeeSearchFilter {
    designation: String
    department: String
  }

  type Query {
    login(input: LoginInput!): ApiResponse!
    getAllEmployees: ApiResponse!
    getEmployeeByEid(eid: ID!): ApiResponse!
    searchEmployees(filter: EmployeeSearchFilter!): ApiResponse!
  }

  type Mutation {
    signup(input: SignupInput!): ApiResponse!
    addEmployee(input: EmployeeInput!): ApiResponse!
    updateEmployeeByEid(eid: ID!, input: EmployeeInput!): ApiResponse!
    deleteEmployeeByEid(eid: ID!): ApiResponse!
  }
`;