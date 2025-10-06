import { Book, CreateBookInput, UpdateBookInput } from "../types";
import { Context } from "../context";

export const bookResolvers = {
  Query: {
    // Book queries
    books: async (
      _: unknown,
      __: unknown,
      context: Context
    ): Promise<Book[]> => {
      return await context.prisma.book.findMany();
    },

    book: async (
      _: unknown,
      { id }: { id: string },
      context: Context
    ): Promise<Book | null> => {
      return await context.prisma.book.findUnique({
        where: { id: parseInt(id) },
      });
    },

    bookByIsbn: async (
      _: unknown,
      { isbn }: { isbn: string },
      context: Context
    ): Promise<Book | null> => {
      return await context.prisma.book.findUnique({
        where: { isbn },
      });
    },

    booksByCategory: async (
      _: unknown,
      { category }: { category: string },
      context: Context
    ): Promise<Book[]> => {
      return await context.prisma.book.findMany({
        where: { category },
      });
    },

    booksByAuthor: async (
      _: unknown,
      { author }: { author: string },
      context: Context
    ): Promise<Book[]> => {
      return await context.prisma.book.findMany({
        where: { author },
      });
    },

    booksByStatus: async (
      _: unknown,
      { status }: { status: string },
      context: Context
    ): Promise<Book[]> => {
      return await context.prisma.book.findMany({
        where: { status },
      });
    },

    searchBooks: async (
      _: unknown,
      { query }: { query: string },
      context: Context
    ): Promise<Book[]> => {
      return await context.prisma.book.findMany({
        where: {
          OR: [
            { title: { contains: query, mode: "insensitive" } },
            { author: { contains: query, mode: "insensitive" } },
            { description: { contains: query, mode: "insensitive" } },
          ],
        },
      });
    },
  },

  Mutation: {
    // Book mutations
    createBook: async (
      _: unknown,
      { input }: { input: CreateBookInput },
      context: Context
    ): Promise<Book> => {
      return await context.prisma.book.create({
        data: {
          ...input,
          tags: input.tags || [],
        },
      });
    },

    updateBook: async (
      _: unknown,
      { id, input }: { id: string; input: UpdateBookInput },
      context: Context
    ): Promise<Book | null> => {
      return await context.prisma.book.update({
        where: { id: parseInt(id) },
        data: input,
      });
    },

    deleteBook: async (
      _: unknown,
      { id }: { id: string },
      context: Context
    ): Promise<boolean> => {
      try {
        await context.prisma.book.delete({ where: { id: parseInt(id) } });
        return true;
      } catch {
        return false;
      }
    },

    updateBookQuantity: async (
      _: unknown,
      { id, quantity }: { id: string; quantity: number },
      context: Context
    ): Promise<Book | null> => {
      return await context.prisma.book.update({
        where: { id: parseInt(id) },
        data: { quantity },
      });
    },

    updateBookStatus: async (
      _: unknown,
      { id, status }: { id: string; status: string },
      context: Context
    ): Promise<Book | null> => {
      return await context.prisma.book.update({
        where: { id: parseInt(id) },
        data: { status },
      });
    },
  },
};
