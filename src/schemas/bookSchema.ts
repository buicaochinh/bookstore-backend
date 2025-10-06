export const bookSchema = `#graphql
  type Book {
    id: ID!
    title: String!
    description: String
    author: String!
    year: Int!
    isbn: String
    publisher: String
    language: String!
    pages: Int
    format: String
    category: String
    tags: [String!]!
    price: Float
    status: String!
    quantity: Int!
    coverImage: String
    pdfUrl: String
    createdAt: String!
    updatedAt: String!
  }

  input CreateBookInput {
    title: String!
    description: String
    author: String!
    year: Int!
    isbn: String
    publisher: String
    language: String
    pages: Int
    format: String
    category: String
    tags: [String!]
    price: Float
    quantity: Int
    coverImage: String
    pdfUrl: String
  }

  input UpdateBookInput {
    title: String
    description: String
    author: String
    year: Int
    isbn: String
    publisher: String
    language: String
    pages: Int
    format: String
    category: String
    tags: [String!]
    price: Float
    status: String
    quantity: Int
    coverImage: String
    pdfUrl: String
  }

  extend type Query {
    # Book queries
    books: [Book!]!
    book(id: ID!): Book
    bookByIsbn(isbn: String!): Book
    booksByCategory(category: String!): [Book!]!
    booksByAuthor(author: String!): [Book!]!
    booksByStatus(status: String!): [Book!]!
    searchBooks(query: String!): [Book!]!
  }

  extend type Mutation {
    # Book mutations
    createBook(input: CreateBookInput!): Book!
    updateBook(id: ID!, input: UpdateBookInput!): Book
    deleteBook(id: ID!): Boolean!
    updateBookQuantity(id: ID!, quantity: Int!): Book
    updateBookStatus(id: ID!, status: String!): Book
  }
`;
