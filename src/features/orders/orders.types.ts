import { orderItems, orders } from "@/db/schema.js";

export type Order = typeof orders.$inferSelect;
type PaymentProvider = "stripe" | "cash_on_delivery" | "other";
export type OrderInput = {
  shippingAddress: string;
  shippingCity: string;
  shippingPhone: string;
  paymentProvider: PaymentProvider;
  notes?: string;
  items: {
    bookId: string;
    quantity: number;
  }[];
};

export type OrderItem = Omit<typeof orderItems.$inferSelect, "id" | "orderId">;
