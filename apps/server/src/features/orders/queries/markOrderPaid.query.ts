import { db } from "@/db/index.js";
import { orders, payments } from "@/db/schema.js";
import { and, eq } from "drizzle-orm";

export const markOrderPaid = (
  sessionId: string,
  paymentIntentId: string | null,
) =>
  db.transaction(async (tx) => {
    const [payment] = await tx
      .update(payments)
      .set({
        status: "succeeded",
        paidAt: new Date(),
        providerReference: paymentIntentId,
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(payments.providerPaymentId, sessionId),
          eq(payments.status, "pending"),
        ),
      )
      .returning();

    if (!payment) return; // اتعالج قبل كده (Stripe ممكن يبعت نفس الحدث مرتين)

    await tx
      .update(orders)
      .set({
        paymentStatus: "succeeded",
        status: "confirmed",
        updatedAt: new Date(),
      })
      .where(eq(orders.id, payment.orderId));
  });
