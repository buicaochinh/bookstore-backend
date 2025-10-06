export const loggingMiddleware = async (
  resolve: any,
  root: any,
  args: any,
  context: any,
  info: any
) => {
  const start = Date.now();

  // Log request
  console.log(`[GraphQL] ${info.operation.operation} ${info.fieldName}`, {
    userId: context.user?.id,
    args: info.fieldName.includes("login")
      ? { ...args, password: "[HIDDEN]" }
      : args,
    timestamp: new Date().toISOString(),
  });

  try {
    const result = await resolve(root, args, context, info);
    const duration = Date.now() - start;

    // Log success
    console.log(`[GraphQL] ✅ ${info.fieldName} completed in ${duration}ms`);

    return result;
  } catch (error) {
    const duration = Date.now() - start;

    // Log error
    console.error(`[GraphQL] ❌ ${info.fieldName} failed in ${duration}ms:`, {
      error: error instanceof Error ? error.message : String(error),
      userId: context.user?.id,
      timestamp: new Date().toISOString(),
    });

    throw error;
  }
};
