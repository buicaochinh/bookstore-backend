import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

export interface CreateUserInput {
  email: string;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role?: string;
}

export interface UpdateUserInput {
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
  role?: string;
  status?: string;
}

export class UserService {
  /**
   * Tạo user mới với cuid
   */
  async createUser(data: CreateUserInput) {
    return await prisma.user.create({
      data,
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
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  /**
   * Lấy user theo ID
   */
  async getUserById(id: string) {
    return await prisma.user.findUnique({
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
  }

  /**
   * Lấy user theo email
   */
  async getUserByEmail(email: string) {
    return await prisma.user.findUnique({
      where: { email },
    });
  }

  /**
   * Lấy user theo username
   */
  async getUserByUsername(username: string) {
    return await prisma.user.findUnique({
      where: { username },
    });
  }

  /**
   * Cập nhật user
   */
  async updateUser(id: string, data: UpdateUserInput) {
    return await prisma.user.update({
      where: { id },
      data,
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
        updatedAt: true,
      },
    });
  }

  /**
   * Xóa user (soft delete)
   */
  async deleteUser(id: string) {
    return await prisma.user.update({
      where: { id },
      data: { status: "inactive" },
    });
  }

  /**
   * Lấy danh sách users với pagination
   */
  async getUsers(limit = 10, offset = 0) {
    const [users, total] = await Promise.all([
      prisma.user.findMany({
        take: limit,
        skip: offset,
        orderBy: { createdAt: "desc" },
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
        },
      }),
      prisma.user.count(),
    ]);

    return {
      users,
      total,
      hasMore: offset + limit < total,
    };
  }

  /**
   * Cập nhật last login
   */
  async updateLastLogin(id: string) {
    return await prisma.user.update({
      where: { id },
      data: { lastLogin: new Date() },
    });
  }

  /**
   * Xác thực user
   */
  async verifyUser(id: string) {
    return await prisma.user.update({
      where: { id },
      data: { isVerified: true },
    });
  }
}

export const userService = new UserService();
