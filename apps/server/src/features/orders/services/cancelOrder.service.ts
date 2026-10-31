import { stripe } from "@/lib/stripe.js";
import { AppError } from "@/lib/errors.js";
import {
  cancelOrderQuery,
  markPaymentRefunded,
} from "../queries/cancelOrder.query.js";

export const cancelOrderService = async (userId: string, orderId: string) => {
  const { order, payment } = await cancelOrderQuery(orderId, userId);

  if (payment.provider === "stripe") {
    if (payment.status === "pending" && payment.providerPaymentId) {
      await stripe.checkout.sessions
        .expire(payment.providerPaymentId)
        .catch(() => {});
    }

    if (payment.status === "succeeded") {
      if (!payment.providerReference) {
        throw new AppError(
          "تم إلغاء الطلب لكن بيانات الدفع ناقصة، يلزم استرجاع يدوي",
          500,
        );
      }
      try {
        await stripe.refunds.create(
          { payment_intent: payment.providerReference },
          { idempotencyKey: `refund-${orderId}` },
        );
        await markPaymentRefunded(orderId);
      } catch (err) {
        console.error("REFUND ERROR:", err);
        throw new AppError(
          "تم إلغاء الطلب لكن فشل استرجاع المبلغ، سيتم التعامل معه",
          502,
          err,
        );
      }
    }
  }

  return order;
};
