import { GraphQLError } from "graphql";

export const validationMiddleware = async (
  resolve: any,
  root: any,
  args: any,
  context: any,
  info: any
) => {
  // Debug logging (remove in production)
  if (process.env.NODE_ENV === "development") {
    console.log(`[Validation] ${info.fieldName}`, {
      args,
      hasId: !!args.id,
      operation: info.operation?.operation,
      fieldName: info.fieldName,
      parentType: info.parentType?.name,
      returnType: info.returnType?.toString(),
    });
  }

  // Validate login
  if (info.fieldName === "loginUser") {
    const { email, password } = args;

    if (!email || !email.includes("@")) {
      throw new GraphQLError("Valid email is required");
    }

    if (!password || password.length < 1) {
      throw new GraphQLError("Password is required");
    }

    return resolve(root, args, context, info);
  }

  // Validate user creation
  if (info.fieldName === "createUser") {
    const { input } = args;

    if (!input.email || !input.email.includes("@")) {
      throw new GraphQLError("Invalid email format");
    }

    if (!input.password || input.password.length < 6) {
      throw new GraphQLError("Password must be at least 6 characters");
    }

    if (!input.firstName || input.firstName.trim().length === 0) {
      throw new GraphQLError("First name is required");
    }

    if (!input.lastName || input.lastName.trim().length === 0) {
      throw new GraphQLError("Last name is required");
    }
  }

  // Validate book creation
  if (info.fieldName === "createBook") {
    const { input } = args;

    if (!input.title || input.title.trim().length === 0) {
      throw new GraphQLError("Title is required");
    }

    if (!input.author || input.author.trim().length === 0) {
      throw new GraphQLError("Author is required");
    }

    if (
      !input.year ||
      input.year < 1000 ||
      input.year > new Date().getFullYear() + 10
    ) {
      throw new GraphQLError("Invalid year");
    }

    if (input.price && input.price < 0) {
      throw new GraphQLError("Price cannot be negative");
    }

    if (input.quantity && input.quantity < 0) {
      throw new GraphQLError("Quantity cannot be negative");
    }
  }

  // Validate ID parameters - only for top-level operations, not nested fields
  if (
    ["user", "updateUser", "deleteUser"].includes(info.fieldName) &&
    info.parentType?.name !== "AuthResponse"
  ) {
    if (
      !args.id ||
      (typeof args.id === "string" && args.id.trim().length === 0)
    ) {
      throw new GraphQLError("Valid ID is required");
    }
  }

  if (["book", "updateBook", "deleteBook"].includes(info.fieldName)) {
    if (!args.id || isNaN(parseInt(args.id))) {
      throw new GraphQLError("Valid book ID is required");
    }
  }

  return resolve(root, args, context, info);
};
