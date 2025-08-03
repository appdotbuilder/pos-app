
import { z } from 'zod';

// User roles enum
export const userRoleEnum = z.enum(['cashier', 'manager', 'admin']);
export type UserRole = z.infer<typeof userRoleEnum>;

// Payment methods enum
export const paymentMethodEnum = z.enum(['cash', 'card', 'digital_wallet', 'bank_transfer']);
export type PaymentMethod = z.infer<typeof paymentMethodEnum>;

// Transaction status enum
export const transactionStatusEnum = z.enum(['pending', 'completed', 'cancelled', 'refunded']);
export type TransactionStatus = z.infer<typeof transactionStatusEnum>;

// Category schema
export const categorySchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});
export type Category = z.infer<typeof categorySchema>;

export const createCategoryInputSchema = z.object({
  name: z.string().min(1),
  description: z.string().nullable()
});
export type CreateCategoryInput = z.infer<typeof createCategoryInputSchema>;

export const updateCategoryInputSchema = z.object({
  id: z.number(),
  name: z.string().min(1).optional(),
  description: z.string().nullable().optional()
});
export type UpdateCategoryInput = z.infer<typeof updateCategoryInputSchema>;

// Product schema
export const productSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  price: z.number(),
  cost_price: z.number(),
  stock_quantity: z.number().int(),
  min_stock_level: z.number().int(),
  barcode: z.string().nullable(),
  category_id: z.number().nullable(),
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});
export type Product = z.infer<typeof productSchema>;

export const createProductInputSchema = z.object({
  name: z.string().min(1),
  description: z.string().nullable(),
  price: z.number().positive(),
  cost_price: z.number().positive(),
  stock_quantity: z.number().int().nonnegative(),
  min_stock_level: z.number().int().nonnegative().default(5),
  barcode: z.string().nullable(),
  category_id: z.number().nullable(),
  is_active: z.boolean().default(true)
});
export type CreateProductInput = z.infer<typeof createProductInputSchema>;

export const updateProductInputSchema = z.object({
  id: z.number(),
  name: z.string().min(1).optional(),
  description: z.string().nullable().optional(),
  price: z.number().positive().optional(),
  cost_price: z.number().positive().optional(),
  stock_quantity: z.number().int().nonnegative().optional(),
  min_stock_level: z.number().int().nonnegative().optional(),
  barcode: z.string().nullable().optional(),
  category_id: z.number().nullable().optional(),
  is_active: z.boolean().optional()
});
export type UpdateProductInput = z.infer<typeof updateProductInputSchema>;

// User schema
export const userSchema = z.object({
  id: z.number(),
  username: z.string(),
  email: z.string(),
  password_hash: z.string(),
  full_name: z.string(),
  role: userRoleEnum,
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});
export type User = z.infer<typeof userSchema>;

export const createUserInputSchema = z.object({
  username: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6),
  full_name: z.string().min(1),
  role: userRoleEnum,
  is_active: z.boolean().default(true)
});
export type CreateUserInput = z.infer<typeof createUserInputSchema>;

export const updateUserInputSchema = z.object({
  id: z.number(),
  username: z.string().min(3).optional(),
  email: z.string().email().optional(),
  password: z.string().min(6).optional(),
  full_name: z.string().min(1).optional(),
  role: userRoleEnum.optional(),
  is_active: z.boolean().optional()
});
export type UpdateUserInput = z.infer<typeof updateUserInputSchema>;

// Transaction schema
export const transactionSchema = z.object({
  id: z.number(),
  cashier_id: z.number(),
  total_amount: z.number(),
  discount_amount: z.number(),
  tax_amount: z.number(),
  final_amount: z.number(),
  payment_method: paymentMethodEnum,
  status: transactionStatusEnum,
  receipt_number: z.string(),
  notes: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});
export type Transaction = z.infer<typeof transactionSchema>;

export const createTransactionInputSchema = z.object({
  cashier_id: z.number(),
  total_amount: z.number().positive(),
  discount_amount: z.number().nonnegative().default(0),
  tax_amount: z.number().nonnegative().default(0),
  payment_method: paymentMethodEnum,
  notes: z.string().nullable()
});
export type CreateTransactionInput = z.infer<typeof createTransactionInputSchema>;

// Transaction Item schema
export const transactionItemSchema = z.object({
  id: z.number(),
  transaction_id: z.number(),
  product_id: z.number(),
  quantity: z.number().int(),
  unit_price: z.number(),
  total_price: z.number(),
  created_at: z.coerce.date()
});
export type TransactionItem = z.infer<typeof transactionItemSchema>;

export const createTransactionItemInputSchema = z.object({
  transaction_id: z.number(),
  product_id: z.number(),
  quantity: z.number().int().positive(),
  unit_price: z.number().positive()
});
export type CreateTransactionItemInput = z.infer<typeof createTransactionItemInputSchema>;

// Stock Movement schema
export const stockMovementTypeEnum = z.enum(['in', 'out', 'adjustment']);
export type StockMovementType = z.infer<typeof stockMovementTypeEnum>;

export const stockMovementSchema = z.object({
  id: z.number(),
  product_id: z.number(),
  movement_type: stockMovementTypeEnum,
  quantity: z.number().int(),
  reference_type: z.string().nullable(),
  reference_id: z.number().nullable(),
  notes: z.string().nullable(),
  created_by: z.number(),
  created_at: z.coerce.date()
});
export type StockMovement = z.infer<typeof stockMovementSchema>;

export const createStockMovementInputSchema = z.object({
  product_id: z.number(),
  movement_type: stockMovementTypeEnum,
  quantity: z.number().int(),
  reference_type: z.string().nullable(),
  reference_id: z.number().nullable(),
  notes: z.string().nullable(),
  created_by: z.number()
});
export type CreateStockMovementInput = z.infer<typeof createStockMovementInputSchema>;

// Report schemas
export const salesReportSchema = z.object({
  date: z.string(),
  total_sales: z.number(),
  total_transactions: z.number(),
  total_profit: z.number(),
  total_cost: z.number()
});
export type SalesReport = z.infer<typeof salesReportSchema>;

export const reportPeriodInputSchema = z.object({
  start_date: z.string(),
  end_date: z.string()
});
export type ReportPeriodInput = z.infer<typeof reportPeriodInputSchema>;

// Low stock alert schema
export const lowStockAlertSchema = z.object({
  product_id: z.number(),
  product_name: z.string(),
  current_stock: z.number(),
  min_stock_level: z.number()
});
export type LowStockAlert = z.infer<typeof lowStockAlertSchema>;

// Receipt data schema
export const receiptDataSchema = z.object({
  transaction_id: z.number(),
  receipt_number: z.string(),
  cashier_name: z.string(),
  items: z.array(z.object({
    name: z.string(),
    quantity: z.number(),
    unit_price: z.number(),
    total_price: z.number()
  })),
  total_amount: z.number(),
  discount_amount: z.number(),
  tax_amount: z.number(),
  final_amount: z.number(),
  payment_method: paymentMethodEnum,
  date: z.coerce.date()
});
export type ReceiptData = z.infer<typeof receiptDataSchema>;
