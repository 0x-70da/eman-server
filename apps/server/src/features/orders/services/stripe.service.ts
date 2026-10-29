import { eq } from "drizzle-orm";
import { db } from "@/db/index.js";
import { payments } from "@/db/schema.js";
import { stripe } from "@/lib/stripe.js";
import { toMinor } from "../utils/toMinor.js";
import { Order, OrderItem } from "@/features/orders/orders.types.js";

export const createStripeCheckout = async (
  order: Order,
  items: OrderItem[],
) => {
  const line_items = items.map((i) => ({
    quantity: i.quantity,
    price_data: {
      currency: "egp",
      unit_amount: toMinor(i.unitPrice),
      product_data: { name: i.bookTitle },
    },
  }));

  if (Number(order.shippingCost) > 0) {
    line_items.push({
      quantity: 1,
      price_data: {
        currency: "egp",
        unit_amount: toMinor(order.shippingCost),
        product_data: { name: "الشحن" },
      },
    });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items,
    locale: "auto",
    client_reference_id: order.id,
    metadata: { orderId: order.id },
    expires_at: Math.floor(Date.now() / 1000) + 30 * 60, // 30 دقيقة (أقل مدة مسموحة)
    success_url: `${process.env.CLIENT_URL}/orders/${order.id}?paid=1`,
    cancel_url: `${process.env.CLIENT_URL}/orders/${order.id}`,
  });

  await db
    .update(payments)
    .set({ providerPaymentId: session.id })
    .where(eq(payments.orderId, order.id));

  return session.url!;
};
