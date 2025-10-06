export const userSchema = `#graphql
  type User {
    id: ID!
    email: String!
    username: String!
    firstName: String!
    lastName: String!
    phone: String
    avatar: String
    role: String!
    status: String!
    isVerified: Boolean!
    lastLogin: String
    createdAt: String!
    updatedAt: String!
  }

  input CreateUserInput {
    email: String!
    username: String!
    password: String!
    firstName: String!
    lastName: String!
    phone: String
    role: String
  }

  input UpdateUserInput {
    email: String
    username: String
    firstName: String
    lastName: String
    phone: String
    avatar: String
    role: String
    status: String
    isVerified: Boolean
  }

  type AuthResponse {
    user: User!
    token: String!
  }

  extend type Query {
    # User queries
    users: [User!]!
    user(id: ID!): User
    userByEmail(email: String!): User
    userByUsername(username: String!): User
    me: User # Current user (requires authentication)
  }

  extend type Mutation {
    # User mutations
    createUser(input: CreateUserInput!): User!
    updateUser(id: ID!, input: UpdateUserInput!): User
    deleteUser(id: ID!): Boolean!
    loginUser(email: String!, password: String!): AuthResponse
    logoutUser(id: ID!): Boolean!
  }
`;
