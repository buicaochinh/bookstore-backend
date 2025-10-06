import { shield, rule, and, or, allow } from "graphql-shield";

// Rules for different operations
const isAuthenticated = rule({ cache: "contextual" })(
  async (parent, args, context) => {
    return context.user !== null;
  }
);

const isAdmin = rule({ cache: "contextual" })(async (parent, args, context) => {
  return context.user?.role === "admin";
});

const isOwner = rule({ cache: "contextual" })(async (parent, args, context) => {
  return context.user?.id === args.id;
});

const allowAll = rule({ cache: "contextual" })(async () => {
  return true;
});

// Permissions
export const permissions = shield(
  {
    Query: {
      users: isAuthenticated,
      user: allow, // Allow user query (will be validated in resolver)
      userByEmail: allow, // Allow userByEmail query (will be validated in resolver)
      userByUsername: allow, // Allow userByUsername query (will be validated in resolver)
      me: isAuthenticated, // Current user requires authentication
    },
    Mutation: {
      // User mutations
      createUser: allow, // Allow registration
      updateUser: and(isAuthenticated, or(isAdmin, isOwner)),
      deleteUser: and(isAuthenticated, isAdmin),
      loginUser: allow, // Allow login
      logoutUser: isAuthenticated,

      // Book mutations
      createBook: isAuthenticated,
      updateBook: isAuthenticated,
      deleteBook: isAuthenticated,
      updateBookQuantity: isAuthenticated,
      updateBookStatus: isAuthenticated,
    },
  },
  {
    fallbackRule: allow,
    debug: true, // Always enable debug for troubleshooting
  }
);
