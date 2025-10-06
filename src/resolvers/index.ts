import { userResolvers } from "./userResolvers";
import { bookResolvers } from "./bookResolvers";

// Merge all resolvers
export const resolvers = {
  Query: {
    ...userResolvers.Query,
    ...bookResolvers.Query,
  },
  Mutation: {
    ...userResolvers.Mutation,
    ...bookResolvers.Mutation,
  },
};
