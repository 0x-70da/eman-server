import type { Book } from "./book.types.js";

export type Item = Book & {
  category: string;
};

export type GetBooksResponseData = {
  items: Item[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type Category = {
  id: string;
  name: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
};

export type PaymentProviders = "other" | "stripe" | "cash_on_delivery";

export type CreateOrderRequestData = {
  items: {
    bookId: string;
    quantity: number;
  }[];
  shippingAddress: string;
  shippingCity: string;
  shippingPhone: string;
  notes?: string;
  paymentProvider: PaymentProviders;
};

export type PaymentStatus = "failed" | "pending" | "refunded" | "succeeded";

export type OrderStatus =
  "cancelled" | "confirmed" | "delivered" | "pending" | "shipped";

export type Order = {
  createdAt: Date;
  id: string;
  notes?: string;
  paymentStatus: PaymentStatus;
  shippingAddress: string;
  shippingCity: string;
  shippingCost: string;
  shippingPhone: string;
  status: OrderStatus;
  subtotal: string;
  total: string;
  updatedAt: Date;
  userId: string;
};

export type CreateOrderResponseData = {
  order: Order;
  checkoutUrl: string;
};

export type OrderItem = {
  bookId?: string;
  bookTitle: string;
  id: string;
  lineTotal: string;
  orderId: string;
  quantity: number;
  unitPrice: string;
};

export type Payment = {
  amount: string;
  createdAt: Date;
  currency: string;
  failureReason?: string;
  id: string;
  orderId: string;
  paidAt?: Date;
  provider: "cash_on_delivery" | "other" | "stripe";
  providerPaymentId?: string;
  providerReference?: string;
  status: "failed" | "pending" | "refunded" | "succeeded";
  updatedAt: Date;
};

export type OrderPayment = Omit<
  Payment,
  | "orderId"
  | "createdAt"
  | "updatedAt"
  | "failureReason"
  | "providerPaymentId"
  | "providerReference"
>;

export type GetOrderDetailsResponseData = {
  order: Order;
  orderItems: OrderItem[];
  payment?: OrderPayment;
};

export type AddBookRequestData = Omit<
  Book,
  "id" | "createdAt" | "updatedAt" | "slug" | "stock"
> & { quantity: number };

export type UpdateBookRequestData = Partial<AddBookRequestData>;
