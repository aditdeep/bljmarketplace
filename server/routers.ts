import { COOKIE_NAME } from "@shared/const";

import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import {
  getDb,
  getUserById,
  getVendorByUserId,
  getVendorById,
  getProductById,
  getApprovedProducts,
  getProductsByCategory,
  getCategories,
  getOrdersByUserId,
  getOrderItemsByOrderId,
  getReviewsByProductId,
  getExchangeRate,
  getCartItems,
  getCommissionsByVendor,
  getVendorSalesReport,
} from "./db";
import { vendors, products, categories, orders, orderItems, reviews, commissions } from "../drizzle/schema";
import { eq, and } from "drizzle-orm";

/**
 * Admin-only procedure - checks if user is admin
 */
const adminProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Admin access required",
    });
  }
  return next({ ctx });
});

/**
 * Vendor-only procedure - checks if user is vendor
 */
const vendorProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  if (ctx.user.role !== "vendor") {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Vendor access required",
    });
  }
  return next({ ctx });
});

/**
 * Customer-only procedure - checks if user is customer
 */
const customerProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  if (ctx.user.role !== "customer") {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Customer access required",
    });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
    getCurrentUser: protectedProcedure.query(async ({ ctx }) => {
      const user = await getUserById(ctx.user.id);
      if (!user) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "User not found",
        });
      }

      // Get vendor info if user is vendor
      let vendor = null;
      if (user.role === "vendor") {
        vendor = await getVendorByUserId(user.id);
      }

      return { user, vendor };
    }),
  }),

  /**
   * Admin routes for managing vendors, products, categories, and orders
   */
  admin: router({
    getStats: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) {
        return {
          vendorCount: 0,
          productCount: 0,
          orderCount: 0,
          totalRevenue: 0,
        };
      }

      const vendorCount = await db
        .select()
        .from(vendors)
        .then((result) => result.length);

      const productCount = await db
        .select()
        .from(products)
        .then((result) => result.length);

      const orderCount = await db
        .select()
        .from(orders)
        .then((result) => result.length);

      const totalRevenue = await db
        .select()
        .from(orders)
        .then((result) => result.reduce((sum, order) => {
          const amount = typeof order.totalAmountPi === 'string' 
            ? parseFloat(order.totalAmountPi) 
            : (order.totalAmountPi || 0);
          return sum + amount;
        }, 0));

      return {
        vendorCount,
        productCount,
        orderCount,
        totalRevenue,
      };
    }),

    vendors: router({
      list: adminProcedure.query(async () => {
        const db = await getDb();
        if (!db) return [];

        return await db.select().from(vendors);
      }),

      approve: adminProcedure
        .input(z.object({ vendorId: z.number() }))
        .mutation(async ({ input }) => {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          await db
            .update(vendors)
            .set({ isApproved: true })
            .where(eq(vendors.id, input.vendorId));

          return { success: true };
        }),

      reject: adminProcedure
        .input(z.object({ vendorId: z.number() }))
        .mutation(async ({ input }) => {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          await db
            .update(vendors)
            .set({ isApproved: false, isActive: false })
            .where(eq(vendors.id, input.vendorId));

          return { success: true };
        }),

      getDetails: adminProcedure
        .input(z.object({ vendorId: z.number() }))
        .query(async ({ input }) => {
          return await getVendorById(input.vendorId);
        }),
    }),

    products: router({
      list: adminProcedure.query(async () => {
        const db = await getDb();
        if (!db) return [];

        return await db.select().from(products);
      }),

      approve: adminProcedure
        .input(z.object({ productId: z.number() }))
        .mutation(async ({ input }) => {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          await db
            .update(products)
            .set({ isApproved: true })
            .where(eq(products.id, input.productId));

          return { success: true };
        }),

      reject: adminProcedure
        .input(z.object({ productId: z.number() }))
        .mutation(async ({ input }) => {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          await db
            .update(products)
            .set({ isApproved: false })
            .where(eq(products.id, input.productId));

          return { success: true };
        }),
    }),

    categories: router({
      list: adminProcedure.query(async () => {
        return await getCategories();
      }),

      create: adminProcedure
        .input(
          z.object({
            name: z.string().min(1),
            slug: z.string().min(1),
            description: z.string().optional(),
            image: z.string().optional(),
          })
        )
        .mutation(async ({ input }) => {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          const result = await db.insert(categories).values({
            name: input.name,
            slug: input.slug,
            description: input.description,
            image: input.image,
          });

          return { success: true, id: (result as any).insertId };
        }),

      update: adminProcedure
        .input(
          z.object({
            id: z.number(),
            name: z.string().optional(),
            description: z.string().optional(),
            image: z.string().optional(),
          })
        )
        .mutation(async ({ input }) => {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          const updateData: Record<string, any> = {};
          if (input.name) updateData.name = input.name;
          if (input.description) updateData.description = input.description;
          if (input.image) updateData.image = input.image;

          await db
            .update(categories)
            .set(updateData)
            .where(eq(categories.id, input.id));

          return { success: true };
        }),
    }),

    orders: router({
      list: adminProcedure.query(async () => {
        const db = await getDb();
        if (!db) return [];

        return await db.select().from(orders);
      }),

      getDetails: adminProcedure
        .input(z.object({ orderId: z.number() }))
        .query(async ({ input }) => {
          const order = await getDb()
            .then((db) => db?.select().from(orders).where(eq(orders.id, input.orderId)).limit(1))
            .then((result) => (result && result.length > 0 ? result[0] : null));

          if (!order) {
            throw new TRPCError({
              code: "NOT_FOUND",
              message: "Order not found",
            });
          }

          const items = await getOrderItemsByOrderId(input.orderId);

          return { order, items };
        }),

      updateStatus: adminProcedure
        .input(
          z.object({
            orderId: z.number(),
            status: z.enum(["pending", "processing", "shipped", "delivered", "cancelled"]),
          })
        )
        .mutation(async ({ input }) => {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          await db
            .update(orders)
            .set({ status: input.status })
            .where(eq(orders.id, input.orderId));

          return { success: true };
        }),
    }),
  }),

  /**
   * Vendor routes for managing their own products and orders
   */
  vendor: router({
    profile: router({
      get: vendorProcedure.query(async ({ ctx }) => {
        return await getVendorByUserId(ctx.user.id);
      }),

      update: vendorProcedure
        .input(
          z.object({
            storeName: z.string().optional(),
            storeDescription: z.string().optional(),
            storeImage: z.string().optional(),
            address: z.string().optional(),
            city: z.string().optional(),
            state: z.string().optional(),
            country: z.string().optional(),
            zipCode: z.string().optional(),
            bankAccountName: z.string().optional(),
            bankAccountNumber: z.string().optional(),
            bankName: z.string().optional(),
            piNetworkAddress: z.string().optional(),
          })
        )
        .mutation(async ({ ctx, input }) => {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          const vendor = await getVendorByUserId(ctx.user.id);
          if (!vendor) {
            throw new TRPCError({
              code: "NOT_FOUND",
              message: "Vendor profile not found",
            });
          }

          const updateData: Record<string, any> = {};
          Object.entries(input).forEach(([key, value]) => {
            if (value !== undefined) {
              updateData[key] = value;
            }
          });

          await db
            .update(vendors)
            .set(updateData)
            .where(eq(vendors.id, vendor.id));

          return { success: true };
        }),
    }),

    products: router({
      list: vendorProcedure.query(async ({ ctx }) => {
        return await getProductsByVendor(ctx.user.id);
      }),

      create: vendorProcedure
        .input(
          z.object({
            categoryId: z.number(),
            name: z.string().min(1),
            slug: z.string().min(1),
            description: z.string().optional(),
            priceIDR: z.number().positive(),
            pricePi: z.number().positive(),
            stock: z.number().nonnegative(),
            images: z.array(z.string()).optional(),
          })
        )
        .mutation(async ({ ctx, input }) => {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          const vendor = await getVendorByUserId(ctx.user.id);
          if (!vendor) {
            throw new TRPCError({
              code: "NOT_FOUND",
              message: "Vendor profile not found",
            });
          }

          const result = await db.insert(products).values({
            vendorId: vendor.id as any,
            categoryId: input.categoryId as any,
            name: input.name as any,
            slug: input.slug as any,
            description: input.description as any,
            priceIDR: input.priceIDR as any,
            pricePi: input.pricePi as any,
            stock: input.stock as any,
            images: (input.images || []) as any,
          });

          return { success: true, id: (result as any).insertId };
        }),

      update: vendorProcedure
        .input(
          z.object({
            productId: z.number(),
            name: z.string().optional(),
            description: z.string().optional(),
            priceIDR: z.number().optional(),
            pricePi: z.number().optional(),
            stock: z.number().optional(),
            images: z.array(z.string()).optional(),
          })
        )
        .mutation(async ({ ctx, input }) => {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          const product = await getProductById(input.productId);
          if (!product) {
            throw new TRPCError({
              code: "NOT_FOUND",
              message: "Product not found",
            });
          }

          const vendor = await getVendorByUserId(ctx.user.id);
          if (!vendor || product.vendorId !== vendor.id) {
            throw new TRPCError({
              code: "FORBIDDEN",
              message: "You can only update your own products",
            });
          }

          const updateData: Record<string, any> = {};
          Object.entries(input).forEach(([key, value]) => {
            if (key !== "productId" && value !== undefined) {
              updateData[key] = value;
            }
          });

          await db
            .update(products)
            .set(updateData)
            .where(eq(products.id, input.productId));

          return { success: true };
        }),

      delete: vendorProcedure
        .input(z.object({ productId: z.number() }))
        .mutation(async ({ ctx, input }) => {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          const product = await getProductById(input.productId);
          if (!product) {
            throw new TRPCError({
              code: "NOT_FOUND",
              message: "Product not found",
            });
          }

          const vendor = await getVendorByUserId(ctx.user.id);
          if (!vendor || product.vendorId !== vendor.id) {
            throw new TRPCError({
              code: "FORBIDDEN",
              message: "You can only delete your own products",
            });
          }

          await db
            .update(products)
            .set({ isActive: false })
            .where(eq(products.id, input.productId));

          return { success: true };
        }),
    }),

    orders: router({
      list: vendorProcedure.query(async ({ ctx }) => {
        const db = await getDb();
        if (!db) return [];

        const vendor = await getVendorByUserId(ctx.user.id);
        if (!vendor) return [];

        // Get all order items for this vendor
        const vendorOrderItems = await db
          .select()
          .from(orderItems)
          .where(eq(orderItems.vendorId, vendor.id));

        // Get unique order IDs
        const orderIds = Array.from(new Set(vendorOrderItems.map((item) => item.orderId)));

        if (orderIds.length === 0) return [];

        // Get orders
        return await db
          .select()
          .from(orders)
          .where(eq(orders.id, orderIds[0]));
      }),

      getDetails: vendorProcedure
        .input(z.object({ orderId: z.number() }))
        .query(async ({ ctx, input }) => {
          const vendor = await getVendorByUserId(ctx.user.id);
          if (!vendor) {
            throw new TRPCError({
              code: "NOT_FOUND",
              message: "Vendor profile not found",
            });
          }

          const order = await getDb()
            .then((db) => db?.select().from(orders).where(eq(orders.id, input.orderId)).limit(1))
            .then((result) => (result && result.length > 0 ? result[0] : null));

          if (!order) {
            throw new TRPCError({
              code: "NOT_FOUND",
              message: "Order not found",
            });
          }

          // Get order items for this vendor
          const items = await getDb()
            .then((db) =>
              db
                ?.select()
                .from(orderItems)
                .where(
                  and(
                    eq(orderItems.orderId, input.orderId),
                    eq(orderItems.vendorId, vendor.id)
                  )
                )
            )
            .then((result) => result || []);

          if (items.length === 0) {
            throw new TRPCError({
              code: "FORBIDDEN",
              message: "You don't have items in this order",
            });
          }

          return { order, items };
        }),

      updateStatus: vendorProcedure
        .input(
          z.object({
            orderId: z.number(),
            status: z.enum(["pending", "processing", "shipped", "delivered", "cancelled"]),
          })
        )
        .mutation(async ({ ctx, input }) => {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          const vendor = await getVendorByUserId(ctx.user.id);
          if (!vendor) {
            throw new TRPCError({
              code: "NOT_FOUND",
              message: "Vendor profile not found",
            });
          }

          // Verify vendor has items in this order
          const items = await db
            ?.select()
            .from(orderItems)
            .where(
              and(
                eq(orderItems.orderId, input.orderId),
                eq(orderItems.vendorId, vendor.id)
              )
            );

          if (!items || items.length === 0) {
            throw new TRPCError({
              code: "FORBIDDEN",
              message: "You don't have items in this order",
            });
          }

          await db
            .update(orders)
            .set({ status: input.status })
            .where(eq(orders.id, input.orderId));

          return { success: true };
        }),
    }),

    commissions: router({
      list: vendorProcedure.query(async ({ ctx }) => {
        return await getCommissionsByVendor(ctx.user.id);
      }),

      getSalesReport: vendorProcedure.query(async ({ ctx }) => {
        const vendor = await getVendorByUserId(ctx.user.id);
        if (!vendor) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "Vendor profile not found",
          });
        }

        return await getVendorSalesReport(vendor.id);
      }),
    }),
  }),

  /**
   * Customer routes for browsing products, cart, and orders
   */
  customer: router({
    products: router({
      list: publicProcedure
        .input(
          z.object({
            limit: z.number().default(20),
            offset: z.number().default(0),
          })
        )
        .query(async ({ input }) => {
          return await getApprovedProducts(input.limit, input.offset);
        }),

      getByCategory: publicProcedure
        .input(
          z.object({
            categoryId: z.number(),
            limit: z.number().default(20),
            offset: z.number().default(0),
          })
        )
        .query(async ({ input }) => {
          return await getProductsByCategory(input.categoryId, input.limit, input.offset);
        }),

      getDetails: publicProcedure
        .input(z.object({ productId: z.number() }))
        .query(async ({ input }) => {
          const product = await getProductById(input.productId);
          if (!product) {
            throw new TRPCError({
              code: "NOT_FOUND",
              message: "Product not found",
            });
          }

          const vendor = await getVendorById(product.vendorId);
          const reviews = await getReviewsByProductId(input.productId, 10);

          return { product, vendor, reviews };
        }),
    }),

    categories: router({
      list: publicProcedure.query(async () => {
        return await getCategories();
      }),
    }),

    orders: router({
      list: customerProcedure
        .input(
          z.object({
            limit: z.number().default(20),
            offset: z.number().default(0),
          })
        )
        .query(async ({ ctx, input }) => {
          return await getOrdersByUserId(ctx.user.id, input.limit, input.offset);
        }),

      getDetails: customerProcedure
        .input(z.object({ orderId: z.number() }))
        .query(async ({ ctx, input }) => {
          const order = await getDb()
            .then((db) => db?.select().from(orders).where(eq(orders.id, input.orderId)).limit(1))
            .then((result) => (result && result.length > 0 ? result[0] : null));

          if (!order || order.userId !== ctx.user.id) {
            throw new TRPCError({
              code: "FORBIDDEN",
              message: "Order not found",
            });
          }

          const items = await getOrderItemsByOrderId(input.orderId);

          return { order, items };
        }),
    }),

    reviews: router({
      create: customerProcedure
        .input(
          z.object({
            productId: z.number(),
            orderId: z.number().optional(),
            rating: z.number().min(1).max(5),
            title: z.string().optional(),
            comment: z.string().optional(),
            images: z.array(z.string()).optional(),
          })
        )
        .mutation(async ({ ctx, input }) => {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          const result = await db.insert(reviews).values({
            productId: input.productId,
            userId: ctx.user.id,
            orderId: input.orderId,
            rating: input.rating,
            title: input.title,
            comment: input.comment,
            images: input.images || [],
            isVerified: !!input.orderId,
          });

          return { success: true, id: (result as any).insertId };
        }),

      getByProduct: publicProcedure
        .input(
          z.object({
            productId: z.number(),
            limit: z.number().default(10),
            offset: z.number().default(0),
          })
        )
        .query(async ({ input }) => {
          return await getReviewsByProductId(input.productId, input.limit, input.offset);
        }),
    }),
  }),

  /**
   * Currency and exchange rate routes
   */
  currency: router({
    getExchangeRate: publicProcedure
      .input(
        z.object({
          fromCurrency: z.string(),
          toCurrency: z.string(),
        })
      )
      .query(async ({ input }) => {
        return await getExchangeRate(input.fromCurrency, input.toCurrency);
      }),
  }),
});

export type AppRouter = typeof appRouter;

// Helper function to get products by vendor (used in vendor procedure)
async function getProductsByVendor(vendorId: number, limit = 20, offset = 0) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(products)
    .where(eq(products.vendorId, vendorId))
    .limit(limit)
    .offset(offset);
}
