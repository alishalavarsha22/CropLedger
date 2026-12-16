export type ExpenseCategory =
  | 'Seeds'
  | 'Fertiliser'
  | 'Labour'
  | 'Equipment Rental'
  | 'Other';

export type YieldUnit = 'Quintals' | 'kg' | 'Tonnes' | 'Bags';

export type NavSection =
  | 'dashboard'
  | 'expenses'
  | 'harvest'
  | 'comparison'
  | 'report';

export type BreakEvenBasis = 'Actual' | 'Estimated' | 'None';

export type BreakEvenStatus =
  | 'Above Break-Even'
  | 'Below Break-Even'
  | 'On Track (Est.)'
  | 'Below Est. Break-Even'
  | 'Pending';

export interface EstimatedHarvest {
  yieldQty: number;
  yieldUnit: YieldUnit;
  estimatedRevenue: number;
  notes?: string;
  updatedAt: string;
}

export interface ActualHarvest {
  yieldQty: number;
  yieldUnit: YieldUnit;
  actualRevenue: number;
  saleDate?: string;
  buyerNotes?: string;
  updatedAt: string;
}

export interface CropCycle {
  id: string;
  cropName: string;
  season: string;
  plotSizeAcres: number;
  currency: string;
  estimatedHarvest?: EstimatedHarvest | null;
  actualHarvest?: ActualHarvest | null;
  createdAt: string;
}

export interface Expense {
  id: string;
  cycleId: string;
  date: string;
  category: ExpenseCategory;
  amount: number;
  notes: string;
  createdAt: string;
}

export interface LedgerState {
  cycles: CropCycle[];
  expenses: Expense[];
}

export interface CycleSummary {
  cycle: CropCycle;
  expenses: Expense[];
  totalExpense: number;
  categoryTotals: Record<ExpenseCategory, number>;
  hasEstimate: boolean;
  estimatedYieldQty: number | null;
  estimatedYieldUnit: YieldUnit | null;
  estimatedRevenue: number | null;
  estimatedNetProfit: number | null;
  hasActual: boolean;
  actualYieldQty: number | null;
  actualYieldUnit: YieldUnit | null;
  actualRevenue: number | null;
  actualNetProfit: number | null;
  expensePerAcre: number;
  estimatedProfitPerAcre: number | null;
  actualProfitPerAcre: number | null;
  breakEvenBasis: BreakEvenBasis;
  breakEvenYieldQty: number | null;
  breakEvenYieldUnit: YieldUnit | null;
  breakEvenPricePerUnit: number | null;
  impliedSellingPricePerUnit: number | null;
  breakEvenStatus: BreakEvenStatus;
  status: 'Completed' | 'Ongoing';
}

export interface DashboardMetrics {
  currency: string;
  totalExpense: number;
  estimatedRevenue: number;
  actualRevenue: number;
  estimatedNetProfit: number;
  actualNetProfit: number;
  completedActualNetProfit: number;
  completedExpense: number;
  completedCount: number;
  ongoingCount: number;
  totalAcres: number;
  hasAnyEstimate: boolean;
  hasAnyActual: boolean;
}
