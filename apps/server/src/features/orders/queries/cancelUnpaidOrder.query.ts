import { db } from "@/db/index.js";
import { books, orderItems, orders, payments } from "@/db/schema.js";
import { and, eq, sql } from "drizzle-orm";

export const cancelUnpaidOrder = (orderId: string, reason: string) =>
  db.transaction(async (tx) => {
    const [payment] = await tx
      .update(payments)
      .set({ status: "failed", failureReason: reason, updatedAt: new Date() })
      .where(and(eq(payments.orderId, orderId), eq(payments.status, "pending")))
      .returning();

    if (!payment) return; // اتدفع أو اتلغى قبل كده

    await tx
      .update(orders)
      .set({
        status: "cancelled",
        paymentStatus: "failed",
        updatedAt: new Date(),
      })
      .where(eq(orders.id, orderId));

    const items = await tx
      .select()
      .from(orderItems)
      .where(eq(orderItems.orderId, orderId));
    for (const item of items) {
      if (!item.bookId) continue;
      await tx
        .update(books)
        .set({ stock: sql`${books.stock} + ${item.quantity}` })
        .where(eq(books.id, item.bookId));
    }
  });
