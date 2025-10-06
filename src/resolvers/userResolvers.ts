import {
  User,
  UserResponse,
  CreateUserInput,
  UpdateUserInput,
  AuthResponse,
} from "../types";
import { Context } from "../context";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const userResolvers = {
  Query: {
    // User queries
    users: async (
      _: unknown,
      __: unknown,
      context: Context
    ): Promise<UserResponse[]> => {
      return await context.prisma.user.findMany({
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
    },

    user: async (
      _: unknown,
      { id }: { id: string },
      context: Context
    ): Promise<UserResponse | null> => {
      return await context.prisma.user.findUnique({
        where: { id },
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
    },

    userByEmail: async (
      _: unknown,
      { email }: { email: string },
      context: Context
    ): Promise<UserResponse | null> => {
      return await context.prisma.user.findUnique({
        where: { email },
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
    },

    userByUsername: async (
      _: unknown,
      { username }: { username: string },
      context: Context
    ): Promise<UserResponse | null> => {
      return await context.prisma.user.findUnique({
        where: { username },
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
    },

    me: async (
      _: unknown,
      __: unknown,
      context: Context
    ): Promise<UserResponse | null> => {
      if (!context.user) {
        return null;
      }
      return context.user;
    },
  },

  Mutation: {
    // User mutations
    createUser: async (
      _: unknown,
      { input }: { input: CreateUserInput },
      context: Context
    ): Promise<UserResponse> => {
      const hashedPassword = await bcrypt.hash(input.password, 10);

      return await context.prisma.user.create({
        data: {
          ...input,
          password: hashedPassword,
        },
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
    },

    updateUser: async (
      _: unknown,
      { id, input }: { id: string; input: UpdateUserInput },
      context: Context
    ): Promise<UserResponse | null> => {
      return await context.prisma.user.update({
        where: { id },
        data: input,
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
    },

    deleteUser: async (
      _: unknown,
      { id }: { id: string },
      context: Context
    ): Promise<boolean> => {
      try {
        await context.prisma.user.delete({ where: { id } });
        return true;
      } catch {
        return false;
      }
    },

    loginUser: async (
      _: unknown,
      { email, password }: { email: string; password: string },
      context: Context
    ): Promise<AuthResponse | null> => {
      if (process.env.NODE_ENV === "development") {
        console.log(`[Login] Attempting login for email: ${email}`);
      }

      const user = await context.prisma.user.findUnique({
        where: { email },
      });

      if (process.env.NODE_ENV === "development") {
        console.log(`[Login] User found:`, user ? "Yes" : "No");
      }

      if (!user) {
        if (process.env.NODE_ENV === "development") {
          console.log(`[Login] User not found`);
        }
        return null;
      }

      const passwordMatch = await bcrypt.compare(password, user.password);

      if (process.env.NODE_ENV === "development") {
        console.log(`[Login] Password match:`, passwordMatch);
      }

      if (!passwordMatch) {
        if (process.env.NODE_ENV === "development") {
          console.log(`[Login] Invalid password`);
        }
        return null;
      }

      // Update last login
      await context.prisma.user.update({
        where: { id: user.id },
        data: { lastLogin: new Date() },
      });

      // Generate JWT token
      const token = jwt.sign(
        {
          userId: user.id,
          email: user.email,
          role: user.role,
        },
        process.env.JWT_SECRET || "your-secret-key",
        { expiresIn: "24h" }
      );

      const userResponse: UserResponse = {
        id: user.id,
        email: user.email,
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        avatar: user.avatar,
        role: user.role,
        status: user.status,
        isVerified: user.isVerified,
        lastLogin: user.lastLogin,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      };

      return {
        user: userResponse,
        token,
      };
    },

    logoutUser: async (
      _: unknown,
      { id }: { id: string },
      context: Context
    ): Promise<boolean> => {
      try {
        await context.prisma.user.update({
          where: { id },
          data: { lastLogin: new Date() },
        });
        return true;
      } catch {
        return false;
      }
    },
  },
};
