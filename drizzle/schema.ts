import {
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
  decimal,
  boolean,
  datetime,
  json,
  index,
  foreignKey,
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extended with role field to support multi-role authentication (admin, vendor, customer)
 */
export const users = mysqlTable(
  "users",
  {
    id: int("id").autoincrement().primaryKey(),
    openId: varchar("openId", { length: 64 }).notNull().unique(),
    name: text("name"),
    email: varchar("email", { length: 320 }).unique(),
    phone: varchar("phone", { length: 20 }),
    loginMethod: varchar("loginMethod", { length: 64 }),
    role: mysqlEnum("role", ["admin", "vendor", "customer"]).default("customer").notNull(),
    isActive: boolean("isActive").default(true).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
    lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
  },
  (table) => ({
    emailIdx: index("email_idx").on(table.email),
    roleIdx: index("role_idx").on(table.role),
  })
);

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Vendor profile table - extends user data for vendor-specific information
 */
export const vendors = mysqlTable(
  "vendors",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId").notNull().unique(),
    storeName: varchar("storeName", { length: 255 }).notNull(),
    storeDescription: text("storeDescription"),
    storeImage: varchar("storeImage", { length: 500 }),
    address: text("address"),
    city: varchar("city", { length: 100 }),
    state: varchar("state", { length: 100 }),
    country: varchar("country", { length: 100 }),
    zipCode: varchar("zipCode", { length: 20 }),
    bankAccountName: varchar("bankAccountName", { length: 255 }),
    bankAccountNumber: varchar("bankAccountNumber", { length: 50 }),
    bankName: varchar("bankName", { length: 100 }),
    piNetworkAddress: varchar("piNetworkAddress", { length: 255 }),
    commissionRate: decimal("commissionRate", { precision: 5, scale: 2 }).default("10.00"),
    isApproved: boolean("isApproved").default(false).notNull(),
    isActive: boolean("isActive").default(true).notNull(),
    rating: decimal("rating", { precision: 3, scale: 2 }).default("0.00"),
    totalReviews: int("totalReviews").default(0),
    totalSales: decimal("totalSales", { precision: 15, scale: 2 }).default("0.00"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    userIdFk: foreignKey({ columns: [table.userId], foreignColumns: [users.id] }).onDelete("cascade"),
    userIdIdx: index("vendor_userId_idx").on(table.userId),
    approvedIdx: index("vendor_isApproved_idx").on(table.isApproved),
  })
);

export type Vendor = typeof vendors.$inferSelect;
export type InsertVendor = typeof vendors.$inferInsert;

/**
 * Product categories table
 */
export const categories = mysqlTable(
  "categories",
  {
    id: int("id").autoincrement().primaryKey(),
    name: varchar("name", { length: 255 }).notNull().unique(),
    slug: varchar("slug", { length: 255 }).notNull().unique(),
    description: text("description"),
    image: varchar("image", { length: 500 }),
    isActive: boolean("isActive").default(true).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    slugIdx: index("category_slug_idx").on(table.slug),
  })
);

export type Category = typeof categories.$inferSelect;
export type InsertCategory = typeof categories.$inferInsert;

/**
 * Products table - products belong to vendors and categories
 */
export const products = mysqlTable(
  "products",
  {
    id: int("id").autoincrement().primaryKey(),
    vendorId: int("vendorId").notNull(),
    categoryId: int("categoryId").notNull(),
    name: varchar("name", { length: 255 }).notNull(),
    slug: varchar("slug", { length: 255 }).notNull(),
    description: text("description"),
    priceIDR: decimal("priceIDR", { precision: 15, scale: 2 }).notNull(),
    pricePi: decimal("pricePi", { precision: 15, scale: 8 }).notNull(),
    stock: int("stock").notNull().default(0),
    images: json("images").$type<string[]>().default([]),
    rating: decimal("rating", { precision: 3, scale: 2 }).default("0.00"),
    totalReviews: int("totalReviews").default(0),
    totalSold: int("totalSold").default(0),
    isActive: boolean("isActive").default(true).notNull(),
    isApproved: boolean("isApproved").default(false).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    vendorIdFk: foreignKey({ columns: [table.vendorId], foreignColumns: [vendors.id] }).onDelete("cascade"),
    categoryIdFk: foreignKey({ columns: [table.categoryId], foreignColumns: [categories.id] }).onDelete("restrict"),
    vendorIdIdx: index("product_vendorId_idx").on(table.vendorId),
    categoryIdIdx: index("product_categoryId_idx").on(table.categoryId),
    slugIdx: index("product_slug_idx").on(table.slug),
    approvedIdx: index("product_isApproved_idx").on(table.isApproved),
  })
);

export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;

/**
 * Shopping cart items table
 */
export const cartItems = mysqlTable(
  "cartItems",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId").notNull(),
    productId: int("productId").notNull(),
    quantity: int("quantity").notNull().default(1),
    currency: mysqlEnum("currency", ["IDR", "PI"]).notNull().default("IDR"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    userIdFk: foreignKey({ columns: [table.userId], foreignColumns: [users.id] }).onDelete("cascade"),
    productIdFk: foreignKey({ columns: [table.productId], foreignColumns: [products.id] }).onDelete("cascade"),
    userIdIdx: index("cartItem_userId_idx").on(table.userId),
    productIdIdx: index("cartItem_productId_idx").on(table.productId),
  })
);

export type CartItem = typeof cartItems.$inferSelect;
export type InsertCartItem = typeof cartItems.$inferInsert;

/**
 * Orders table
 */
export const orders = mysqlTable(
  "orders",
  {
    id: int("id").autoincrement().primaryKey(),
    orderNumber: varchar("orderNumber", { length: 50 }).notNull().unique(),
    userId: int("userId").notNull(),
    totalAmountIDR: decimal("totalAmountIDR", { precision: 15, scale: 2 }).notNull(),
    totalAmountPi: decimal("totalAmountPi", { precision: 15, scale: 8 }).notNull(),
    currency: mysqlEnum("currency", ["IDR", "PI"]).notNull().default("IDR"),
    status: mysqlEnum("status", ["pending", "processing", "shipped", "delivered", "cancelled"]).default("pending").notNull(),
    paymentMethod: mysqlEnum("paymentMethod", ["IDR", "PI"]).notNull(),
    paymentStatus: mysqlEnum("paymentStatus", ["pending", "completed", "failed"]).default("pending").notNull(),
    paymentId: varchar("paymentId", { length: 255 }),
    shippingAddress: text("shippingAddress").notNull(),
    shippingCity: varchar("shippingCity", { length: 100 }),
    shippingState: varchar("shippingState", { length: 100 }),
    shippingCountry: varchar("shippingCountry", { length: 100 }),
    shippingZipCode: varchar("shippingZipCode", { length: 20 }),
    shippingCost: decimal("shippingCost", { precision: 15, scale: 2 }).default("0.00"),
    notes: text("notes"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    userIdFk: foreignKey({ columns: [table.userId], foreignColumns: [users.id] }).onDelete("restrict"),
    userIdIdx: index("order_userId_idx").on(table.userId),
    statusIdx: index("order_status_idx").on(table.status),
    paymentStatusIdx: index("order_paymentStatus_idx").on(table.paymentStatus),
    orderNumberIdx: index("order_orderNumber_idx").on(table.orderNumber),
  })
);

export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;

/**
 * Order items table - individual items in an order
 */
export const orderItems = mysqlTable(
  "orderItems",
  {
    id: int("id").autoincrement().primaryKey(),
    orderId: int("orderId").notNull(),
    productId: int("productId").notNull(),
    vendorId: int("vendorId").notNull(),
    quantity: int("quantity").notNull(),
    priceIDR: decimal("priceIDR", { precision: 15, scale: 2 }).notNull(),
    pricePi: decimal("pricePi", { precision: 15, scale: 8 }).notNull(),
    subtotalIDR: decimal("subtotalIDR", { precision: 15, scale: 2 }).notNull(),
    subtotalPi: decimal("subtotalPi", { precision: 15, scale: 8 }).notNull(),
    commissionIDR: decimal("commissionIDR", { precision: 15, scale: 2 }).notNull(),
    commissionPi: decimal("commissionPi", { precision: 15, scale: 8 }).notNull(),
    vendorEarningsIDR: decimal("vendorEarningsIDR", { precision: 15, scale: 2 }).notNull(),
    vendorEarningsPi: decimal("vendorEarningsPi", { precision: 15, scale: 8 }).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({
    orderIdFk: foreignKey({ columns: [table.orderId], foreignColumns: [orders.id] }).onDelete("cascade"),
    productIdFk: foreignKey({ columns: [table.productId], foreignColumns: [products.id] }).onDelete("restrict"),
    vendorIdFk: foreignKey({ columns: [table.vendorId], foreignColumns: [vendors.id] }).onDelete("restrict"),
    orderIdIdx: index("orderItem_orderId_idx").on(table.orderId),
    vendorIdIdx: index("orderItem_vendorId_idx").on(table.vendorId),
  })
);

export type OrderItem = typeof orderItems.$inferSelect;
export type InsertOrderItem = typeof orderItems.$inferInsert;

/**
 * Product reviews and ratings
 */
export const reviews = mysqlTable(
  "reviews",
  {
    id: int("id").autoincrement().primaryKey(),
    productId: int("productId").notNull(),
    userId: int("userId").notNull(),
    orderId: int("orderId"),
    rating: int("rating").notNull(),
    title: varchar("title", { length: 255 }),
    comment: text("comment"),
    images: json("images").$type<string[]>().default([]),
    isVerified: boolean("isVerified").default(false),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    productIdFk: foreignKey({ columns: [table.productId], foreignColumns: [products.id] }).onDelete("cascade"),
    userIdFk: foreignKey({ columns: [table.userId], foreignColumns: [users.id] }).onDelete("cascade"),
    orderIdFk: foreignKey({ columns: [table.orderId], foreignColumns: [orders.id] }).onDelete("set null"),
    productIdIdx: index("review_productId_idx").on(table.productId),
    userIdIdx: index("review_userId_idx").on(table.userId),
  })
);

export type Review = typeof reviews.$inferSelect;
export type InsertReview = typeof reviews.$inferInsert;

/**
 * Commission tracking table
 */
export const commissions = mysqlTable(
  "commissions",
  {
    id: int("id").autoincrement().primaryKey(),
    vendorId: int("vendorId").notNull(),
    orderItemId: int("orderItemId").notNull(),
    orderId: int("orderId").notNull(),
    commissionIDR: decimal("commissionIDR", { precision: 15, scale: 2 }).notNull(),
    commissionPi: decimal("commissionPi", { precision: 15, scale: 8 }).notNull(),
    status: mysqlEnum("status", ["pending", "processed", "paid"]).default("pending").notNull(),
    paidAt: timestamp("paidAt"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    vendorIdFk: foreignKey({ columns: [table.vendorId], foreignColumns: [vendors.id] }).onDelete("cascade"),
    orderItemIdFk: foreignKey({ columns: [table.orderItemId], foreignColumns: [orderItems.id] }).onDelete("cascade"),
    orderIdFk: foreignKey({ columns: [table.orderId], foreignColumns: [orders.id] }).onDelete("cascade"),
    vendorIdIdx: index("commission_vendorId_idx").on(table.vendorId),
    statusIdx: index("commission_status_idx").on(table.status),
  })
);

export type Commission = typeof commissions.$inferSelect;
export type InsertCommission = typeof commissions.$inferInsert;

/**
 * Exchange rates table for real-time currency conversion
 */
export const exchangeRates = mysqlTable(
  "exchangeRates",
  {
    id: int("id").autoincrement().primaryKey(),
    fromCurrency: varchar("fromCurrency", { length: 10 }).notNull(),
    toCurrency: varchar("toCurrency", { length: 10 }).notNull(),
    rate: decimal("rate", { precision: 15, scale: 8 }).notNull(),
    source: varchar("source", { length: 100 }),
    lastUpdated: timestamp("lastUpdated").defaultNow().onUpdateNow().notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({
    currencyPairIdx: index("exchangeRate_currencyPair_idx").on(table.fromCurrency, table.toCurrency),
  })
);

export type ExchangeRate = typeof exchangeRates.$inferSelect;
export type InsertExchangeRate = typeof exchangeRates.$inferInsert;

/**
 * Payment transactions table for tracking all payments
 */
export const payments = mysqlTable(
  "payments",
  {
    id: int("id").autoincrement().primaryKey(),
    orderId: int("orderId").notNull(),
    userId: int("userId").notNull(),
    amountIDR: decimal("amountIDR", { precision: 15, scale: 2 }),
    amountPi: decimal("amountPi", { precision: 15, scale: 8 }),
    currency: mysqlEnum("currency", ["IDR", "PI"]).notNull(),
    paymentMethod: mysqlEnum("paymentMethod", ["IDR", "PI"]).notNull(),
    status: mysqlEnum("status", ["pending", "completed", "failed", "refunded"]).default("pending").notNull(),
    transactionId: varchar("transactionId", { length: 255 }).unique(),
    paymentGatewayResponse: json("paymentGatewayResponse"),
    failureReason: text("failureReason"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    orderIdFk: foreignKey({ columns: [table.orderId], foreignColumns: [orders.id] }).onDelete("restrict"),
    userIdFk: foreignKey({ columns: [table.userId], foreignColumns: [users.id] }).onDelete("restrict"),
    orderIdIdx: index("payment_orderId_idx").on(table.orderId),
    statusIdx: index("payment_status_idx").on(table.status),
  })
);

export type Payment = typeof payments.$inferSelect;
export type InsertPayment = typeof payments.$inferInsert;

/**
 * Email notifications log
 */
export const emailNotifications = mysqlTable(
  "emailNotifications",
  {
    id: int("id").autoincrement().primaryKey(),
    recipientEmail: varchar("recipientEmail", { length: 320 }).notNull(),
    recipientUserId: int("recipientUserId"),
    subject: varchar("subject", { length: 255 }).notNull(),
    type: varchar("type", { length: 50 }).notNull(),
    orderId: int("orderId"),
    relatedData: json("relatedData"),
    status: mysqlEnum("status", ["pending", "sent", "failed"]).default("pending").notNull(),
    sentAt: timestamp("sentAt"),
    failureReason: text("failureReason"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({
    recipientEmailIdx: index("emailNotif_recipientEmail_idx").on(table.recipientEmail),
    statusIdx: index("emailNotif_status_idx").on(table.status),
    typeIdx: index("emailNotif_type_idx").on(table.type),
  })
);

export type EmailNotification = typeof emailNotifications.$inferSelect;
export type InsertEmailNotification = typeof emailNotifications.$inferInsert;
