import { envelop, useSchema, useExtendContext } from "@envelop/core";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { applyMiddleware } from "graphql-middleware";
import { schemas } from "./schemas";
import { resolvers } from "./resolvers";
import { createContext } from "./context";
import {
  permissions,
  validationMiddleware,
  loggingMiddleware,
} from "./middleware";

// Make executable schema from typeDefs and resolvers
const schema = makeExecutableSchema({
  typeDefs: schemas,
  resolvers,
});

// Apply middleware to schema (order matters!)
const schemaWithMiddleware = applyMiddleware(
  schema,
  validationMiddleware, // Validate inputs first
  permissions, // Then check permissions
  loggingMiddleware // Finally log the execution
);

// Create envelop instance
export const getEnveloped = envelop({
  plugins: [useSchema(schemaWithMiddleware), useExtendContext(createContext)],
});
