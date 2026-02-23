const { gql } = require('apollo-server-express');

const typeDefs = gql`
  type User {
    _id: ID!
    username: String!
    email: String!
    created_at: String!
    updated_at: String!
  }

  type Employee {
    _id: ID!
    first_name: String!
    last_name: String!
    email: String!
    gender: String
    designation: String!
    salary: Float!
    date_of_joining: String!
    department: String!
    employee_photo: String
    created_at: String!
    updated_at: String!
  }

  type AuthPayload {
    user: User!
    token: String!
    message: String!
  }

  type MessagePayload {
    success: Boolean!
    message: String!
  }

  input SignupInput {
    username: String!
    email: String!
    password: String!
  }

  input LoginInput {
    usernameOrEmail: String!
    password: String!
  }

  input AddEmployeeInput {
    first_name: String!
    last_name: String!
    email: String!
    gender: String
    designation: String!
    salary: Float!
    date_of_joining: String!
    department: String!
    employee_photo: String
  }

  input UpdateEmployeeInput {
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

  type Query {
    login(input: LoginInput!): AuthPayload
    getAllEmployees: [Employee!]!
    getEmployeeByEid(eid: ID!): Employee
    getEmployeesByDesignationOrDepartment(designation: String, department: String): [Employee!]!
  }

  type Mutation {
    signup(input: SignupInput!): AuthPayload
    addEmployee(input: AddEmployeeInput!): Employee
    updateEmployee(eid: ID!, input: UpdateEmployeeInput!): Employee
    deleteEmployee(eid: ID!): MessagePayload
  }
`;

module.exports = typeDefs;
