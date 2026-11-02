import { and, eq, inArray, sql } from "drizzle-orm";
import { db } from "@/db/index.js";
import { books, orders, orderItems, payments } from "@/db/schema.js";
import { AppError } from "@/lib/errors.js";
import { nullToUndefined } from "@/lib/nullToUndefined.js";

export const cancelOrderQuery = (orderId: string, userId: string) =>
  db.transaction(async (tx) => {
    const [order] = await tx
      .update(orders)
      .set({ status: "cancelled", updatedAt: new Date() })
      .where(
        and(
          eq(orders.id, orderId),
          eq(orders.userId, userId),
          inArray(orders.status, ["pending", "confirmed"]),
        ),
      )
      .returning();

    if (!order) {
      throw new AppError("لا يمكن إلغاء هذا الطلب", 409);
    }

    const items = await tx
      .select()
      .from(orderItems)
      .where(eq(orderItems.orderId, orderId));
    for (const i of items) {
      if (!i.bookId) continue;
      await tx
        .update(books)
        .set({ stock: sql`${books.stock} + ${i.quantity}` })
        .where(eq(books.id, i.bookId));
    }

    const [payment] = await tx
      .select()
      .from(payments)
      .where(eq(payments.orderId, orderId));

    if (!payment) {
      throw new AppError("لا يوجد عملية دفع لهذا الطلب", 409);
    }

    if (payment.status === "pending") {
      await tx
        .update(payments)
        .set({
          status: "failed",
          failureReason: "cancelled by user",
          updatedAt: new Date(),
        })
        .where(eq(payments.id, payment.id));
      await tx
        .update(orders)
        .set({ paymentStatus: "failed" })
        .where(eq(orders.id, orderId));
    }

    return { order: nullToUndefined(order), payment }; // payment هنا بحالتها قبل التعديل
  });

export const markPaymentRefunded = (orderId: string) =>
  db.transaction(async (tx) => {
    await tx
      .update(payments)
      .set({ status: "refunded", updatedAt: new Date() })
      .where(
        and(eq(payments.orderId, orderId), eq(payments.status, "succeeded")),
      );
    await tx
      .update(orders)
      .set({ paymentStatus: "refunded", updatedAt: new Date() })
      .where(eq(orders.id, orderId));
  });
