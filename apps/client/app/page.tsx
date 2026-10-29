import { get } from "@/lib/api";

type Book = {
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

export default async function Home() {
  const data = await get<Book[]>("http://localhost:5000/api/books");
  if (!data.success) {
    return (
      <p>
        Error: {data.message} | Status: {data.status}
      </p>
    );
  }
  return (
    <>
      <h1>Welcome to Next.js by 0x70da</h1>;
      {data.data?.map((book) => (
        <p key={book.id}>{book.title}</p>
      ))}
    </>
  );
}
