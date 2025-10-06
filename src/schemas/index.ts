import { userSchema } from "./userSchema";
import { bookSchema } from "./bookSchema";

export const typeDefs = `#graphql
  type Query {
    _empty: String
  }

  type Mutation {
    _empty: String
  }
`;

// Combine all schemas
export const schemas = [typeDefs, userSchema, bookSchema];
