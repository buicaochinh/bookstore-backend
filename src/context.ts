import { PrismaClient } from "./generated/prisma";
import jwt from "jsonwebtoken";
import { UserResponse } from "./types";

const prisma = new PrismaClient();

export interface Context {
  prisma: PrismaClient;
  user?: UserResponse;
}

export const createContext = async ({
  req,
}: {
  req: any;
}): Promise<Context> => {
  const context: Context = {
    prisma,
  };

  // Extract token from Authorization header
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.substring(7);

    try {
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || "your-secret-key"
      ) as any;

      // Fetch user from database
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
        select: {
          id: true,
          email: true,
          username: true,
          firstName: true,
          lastName: true,
          phone: true,
          avatar: true,
          role: true,
          status: true,
          isVerified: true,
          lastLogin: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      if (user) {
        context.user = user;
      }
    } catch (error) {
      // Token is invalid or expired
      console.log("Invalid token:", error);
    }
  }

  return context;
};
