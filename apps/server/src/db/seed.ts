import "dotenv/config";
import { eq } from "drizzle-orm";
import { db } from "./index.js";
import { books, categories } from "./schema.js";
import { user } from "./auth-schema.js";

// Minimal local seed: categories + a few sample books.
// Safe to re-run: existing rows (by name/title) are kept.
// If SEED_ADMIN_EMAIL is set and that user already signed up,
// the user is promoted to admin (needed for POST/PUT/PATCH/DELETE /api/books).
const seedCategories = [
  { name: "روايات", description: "روايات عربية وعالمية" },
  { name: "كتب دينية", description: "كتب إسلامية ودينية" },
  { name: "تطوير ذات", description: "كتب تطوير الذات والنجاح" },
];

const seedBooks = [
  {
    title: "موسم الهجرة إلى الشمال",
    author: "الطيب صالح",
    description: "رواية عربية مشهورة",
    price: 180,
    stock: 10,
    categoryName: "روايات",
  },
  {
    title: "رياض الصالحين",
    author: "الإمام النووي",
    description: "كتاب في الحديث والأخلاق",
    price: 250,
    stock: 15,
    categoryName: "كتب دينية",
  },
  {
    title: "العادات الذرية",
    author: "جيمس كلير",
    description: "كتاب عن بناء العادات الجيدة",
    price: 220,
    stock: 12,
    categoryName: "تطوير ذات",
  },
];

async function main() {
  const categoryIds = new Map<string, string>();
  for (const category of seedCategories) {
    const [existing] = await db
      .select()
      .from(categories)
      .where(eq(categories.name, category.name));
    if (existing) {
      categoryIds.set(category.name, existing.id);
      console.log(`Category exists: ${category.name} (${existing.id})`);
    } else {
      const [created] = await db.insert(categories).values(category).returning();
      categoryIds.set(category.name, created!.id);
      console.log(`Category created: ${category.name} (${created!.id})`);
    }
  }

  for (const book of seedBooks) {
    const [existing] = await db
      .select()
      .from(books)
      .where(eq(books.title, book.title));
    if (existing) {
      console.log(`Book exists: ${book.title} (${existing.id})`);
      continue;
    }
    const [created] = await db
      .insert(books)
      .values({
        title: book.title,
        author: book.author,
        description: book.description,
        price: book.price,
        stock: book.stock,
        categoryId: categoryIds.get(book.categoryName)!,
      })
      .returning();
    console.log(`Book created: ${book.title} (${created!.id})`);
  }

  const adminEmail = process.env.SEED_ADMIN_EMAIL;
  if (adminEmail) {
    const updated = await db
      .update(user)
      .set({ role: "admin" })
      .where(eq(user.email, adminEmail))
      .returning({ id: user.id, email: user.email, role: user.role });
    if (updated.length > 0) {
      console.log(`Admin promoted: ${adminEmail}`);
    } else {
      console.log(
        `No user found for SEED_ADMIN_EMAIL=${adminEmail}. Sign up first, then re-run the seed.`,
      );
    }
  }

  console.log("Seed done. Use a categoryId above in Postman ({{categoryId}}).");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
