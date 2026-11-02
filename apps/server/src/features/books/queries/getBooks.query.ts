import { db } from "@/db/index.js";
import { books, categories } from "@/db/schema.js";
import { nullToUndefined } from "@/lib/nullToUndefined.js";
import { and, count, desc, eq, getColumns, ilike } from "drizzle-orm";

const escapeLike = (s: string) => s.replace(/[\\%_]/g, "\\$&");

export const getBooksQuery = async ({
  q,
  categoryId,
  page,
  limit,
}: {
  q?: string;
  categoryId?: string;
  page: number;
  limit: number;
}) => {
  const where = and(
    categoryId ? eq(books.categoryId, categoryId) : undefined,
    q ? ilike(books.title, `%${escapeLike(q)}%`) : undefined,
  );

  const [items, [{ total } = { total: 0 }]] = await Promise.all([
    db
      .select({
        ...getColumns(books),
        category: categories.name,
      })
      .from(books)
      .where(where)
      .innerJoin(categories, eq(books.categoryId, categories.id))
      .orderBy(desc(books.createdAt), desc(books.id))
      .limit(limit)
      .offset((page - 1) * limit),
    db.select({ total: count() }).from(books).where(where),
  ]);

  return { items: items.map(nullToUndefined), total };
};
