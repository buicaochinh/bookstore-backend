export interface Book {
  id: number;
  title: string;
  description: string | null;
  author: string;
  year: number;
  isbn: string | null;
  publisher: string | null;
  language: string;
  pages: number | null;
  format: string | null;
  category: string | null;
  tags: string[];
  price: number | null;
  status: string;
  quantity: number;
  coverImage: string | null;
  pdfUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateBookInput {
  title: string;
  description?: string | null;
  author: string;
  year: number;
  isbn?: string | null;
  publisher?: string | null;
  language?: string;
  pages?: number | null;
  format?: string | null;
  category?: string | null;
  tags?: string[];
  price?: number | null;
  quantity?: number;
  coverImage?: string | null;
  pdfUrl?: string | null;
}

export interface UpdateBookInput {
  title?: string;
  description?: string | null;
  author?: string;
  year?: number;
  isbn?: string | null;
  publisher?: string | null;
  language?: string;
  pages?: number | null;
  format?: string | null;
  category?: string | null;
  tags?: string[];
  price?: number | null;
  status?: string;
  quantity?: number;
  coverImage?: string | null;
  pdfUrl?: string | null;
}
