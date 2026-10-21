import { defineRelations } from "drizzle-orm";

import * as schema from "./schema.js";

export const relations = defineRelations(schema, (r) => ({
  user: {
    // One user has many sessions
    sessions: r.many.session(),
    // One user has many accounts (credentials / OAuth providers)
    accounts: r.many.account(),
  },
  session: {
    // A session belongs to one user
    user: r.one.user({
      from: r.session.userId,
      to: r.user.id,
    }),
  },
  account: {
    // An account belongs to one user
    user: r.one.user({
      from: r.account.userId,
      to: r.user.id,
    }),
  },
  orderItems: {
    order: r.one.orders({
      from: r.orderItems.orderId,
      to: r.orders.id,
    }),

    book: r.one.books({
      from: r.orderItems.bookId,
      to: r.books.id,
    }),
  },

  // Payments
  payments: {
    order: r.one.orders({
      from: r.payments.orderId,
      to: r.orders.id,
    }),
  },
}));
