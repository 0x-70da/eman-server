export type Book = {
  author: string | null;
  categoryId: string;
  createdAt: Date;
  description: string | null;
  id: string;
  image: string | null;
  price: string;
  slug: string;
  stock: number;
  title: string;
  updatedAt: Date;
};

export type AddBookData = Omit<
  Book,
  "id" | "slug" | "createdAt" | "updatedAt" | "slug" | "stock"
> & { quantity: number };
