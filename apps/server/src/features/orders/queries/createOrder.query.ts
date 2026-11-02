import { db } from "@/db/index.js";
import { books, orderItems, orders, payments } from "@/db/schema.js";
import { and, eq, gte, inArray, sql } from "drizzle-orm";
import { AppError } from "@/lib/errors.js";
import { round2 } from "../utils/round2.js";
import { SHIPPING_COST } from "../utils/constants.js";
import type { CreateOrderRequestData, OrderItem } from "@workspace/types";
import { nullToUndefined } from "@/lib/nullToUndefined.js";

export const createOrderQuery = async (
  userId: string,
  orderData: CreateOrderRequestData,
) => {
  return await db.transaction(async (tx) => {
    const bookIds = orderData.items.map((item) => item.bookId); // extract books ids from items user sent
    const existingBooks = await tx // searched for books with books ids we extracted
      .select()
      .from(books)
      .where(inArray(books.id, bookIds));

    const existingBooksMap = new Map(
      // turned books into map for easier operations
      existingBooks.map((book) => [book.id, book]),
    );

    let subtotal = 0;
    const itemsToInsert: Omit<OrderItem, "id" | "orderId">[] = [];

    for (const item of orderData.items) {
      const book = existingBooksMap.get(item.bookId); // see if the existing books match the books user sent
      if (!book) {
        throw new AppError(`Book with ID ${item.bookId} does not exist.`, 404);
      }

      const updatedStock = await tx // update stock in books table
        .update(books)
        .set({ stock: sql`${books.stock} - ${item.quantity}` })
        .where(and(eq(books.id, book.id), gte(books.stock, item.quantity)))
        .returning({ id: books.id });

      if (updatedStock.length === 0) {
        throw new AppError(`Not Enough Stock for: ${book.title}`, 409);
      }

      const unitPrice = Number(book.price);
      const lineTotal = round2(unitPrice * item.quantity);
      subtotal += lineTotal;

      itemsToInsert.push({
        bookId: book.id,
        quantity: item.quantity,
        bookTitle: book.title,
        unitPrice: unitPrice.toFixed(2),
        lineTotal: lineTotal.toFixed(2),
      });
    }

    subtotal = round2(subtotal);
    const shippingCost = subtotal > 500 ? 0 : SHIPPING_COST;
    const total = round2(subtotal + shippingCost);

    const [order] = await tx
      .insert(orders)
      .values({
        userId,
        shippingAddress: orderData.shippingAddress,
        shippingCity: orderData.shippingCity,
        shippingPhone: orderData.shippingPhone,
        notes: orderData.notes,
        subtotal: subtotal.toFixed(2),
        shippingCost: shippingCost.toFixed(2),
        total: total.toFixed(2),
      })
      .returning();

    if (!order) {
      throw new AppError("Failed to create order", 500);
    }

    const items = await tx
      .insert(orderItems)
      .values(itemsToInsert.map((item) => ({ ...item, orderId: order.id })))
      .returning();

    if (!items) {
      throw new AppError("Failed to create order", 500);
    }

    const [payment] = await tx
      .insert(payments)
      .values({
        orderId: order.id,
        provider: orderData.paymentProvider,
        amount: total.toFixed(2),
      })
      .returning();

    if (!payment) {
      throw new AppError("Failed to create order", 500);
    }

    return {
      order: nullToUndefined(order),
      payment,
      items: items.map(nullToUndefined),
    };
  });
};
