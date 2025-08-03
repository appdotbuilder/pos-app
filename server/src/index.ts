
import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import {
  createCategoryInputSchema,
  updateCategoryInputSchema,
  createProductInputSchema,
  updateProductInputSchema,
  createUserInputSchema,
  updateUserInputSchema,
  createTransactionInputSchema,
  createTransactionItemInputSchema,
  createStockMovementInputSchema,
  reportPeriodInputSchema
} from './schema';

// Import handlers
import { createCategory } from './handlers/create_category';
import { getCategories } from './handlers/get_categories';
import { updateCategory } from './handlers/update_category';
import { deleteCategory } from './handlers/delete_category';
import { createProduct } from './handlers/create_product';
import { getProducts } from './handlers/get_products';
import { getProductByBarcode } from './handlers/get_product_by_barcode';
import { updateProduct } from './handlers/update_product';
import { deleteProduct } from './handlers/delete_product';
import { getLowStockProducts } from './handlers/get_low_stock_products';
import { createUser } from './handlers/create_user';
import { getUsers } from './handlers/get_users';
import { updateUser } from './handlers/update_user';
import { createTransaction } from './handlers/create_transaction';
import { createTransactionItems } from './handlers/create_transaction_items';
import { getTransactions } from './handlers/get_transactions';
import { getTransactionDetails } from './handlers/get_transaction_details';
import { createStockMovement } from './handlers/create_stock_movement';
import { getStockMovements } from './handlers/get_stock_movements';
import { getSalesReport } from './handlers/get_sales_report';
import { getProfitLossReport } from './handlers/get_profit_loss_report';
import { generateReceiptData } from './handlers/generate_receipt_data';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Category management
  createCategory: publicProcedure
    .input(createCategoryInputSchema)
    .mutation(({ input }) => createCategory(input)),
  getCategories: publicProcedure
    .query(() => getCategories()),
  updateCategory: publicProcedure
    .input(updateCategoryInputSchema)
    .mutation(({ input }) => updateCategory(input)),
  deleteCategory: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteCategory(input.id)),

  // Product management
  createProduct: publicProcedure
    .input(createProductInputSchema)
    .mutation(({ input }) => createProduct(input)),
  getProducts: publicProcedure
    .query(() => getProducts()),
  getProductByBarcode: publicProcedure
    .input(z.object({ barcode: z.string() }))
    .query(({ input }) => getProductByBarcode(input.barcode)),
  updateProduct: publicProcedure
    .input(updateProductInputSchema)
    .mutation(({ input }) => updateProduct(input)),
  deleteProduct: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteProduct(input.id)),
  getLowStockProducts: publicProcedure
    .query(() => getLowStockProducts()),

  // User management
  createUser: publicProcedure
    .input(createUserInputSchema)
    .mutation(({ input }) => createUser(input)),
  getUsers: publicProcedure
    .query(() => getUsers()),
  updateUser: publicProcedure
    .input(updateUserInputSchema)
    .mutation(({ input }) => updateUser(input)),

  // Transaction management
  createTransaction: publicProcedure
    .input(createTransactionInputSchema)
    .mutation(({ input }) => createTransaction(input)),
  createTransactionItems: publicProcedure
    .input(z.array(createTransactionItemInputSchema))
    .mutation(({ input }) => createTransactionItems(input)),
  getTransactions: publicProcedure
    .input(z.object({ limit: z.number().optional() }))
    .query(({ input }) => getTransactions(input.limit)),
  getTransactionDetails: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getTransactionDetails(input.id)),

  // Stock management
  createStockMovement: publicProcedure
    .input(createStockMovementInputSchema)
    .mutation(({ input }) => createStockMovement(input)),
  getStockMovements: publicProcedure
    .input(z.object({ productId: z.number().optional() }))
    .query(({ input }) => getStockMovements(input.productId)),

  // Reports
  getSalesReport: publicProcedure
    .input(reportPeriodInputSchema)
    .query(({ input }) => getSalesReport(input)),
  getProfitLossReport: publicProcedure
    .input(reportPeriodInputSchema)
    .query(({ input }) => getProfitLossReport(input)),

  // Receipt generation
  generateReceiptData: publicProcedure
    .input(z.object({ transactionId: z.number() }))
    .query(({ input }) => generateReceiptData(input.transactionId)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`Cashier TRPC server listening at port: ${port}`);
}

start();
