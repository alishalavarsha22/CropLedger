import { EXPENSE_CATEGORIES } from '../data/sampleData';
import {
  BreakEvenBasis,
  BreakEvenStatus,
  CropCycle,
  CycleSummary,
  DashboardMetrics,
  Expense,
  ExpenseCategory,
  YieldUnit,
} from '../types/ledger';

export function computeCycleSummary(
  cycle: CropCycle,
  allExpenses: Expense[]
): CycleSummary {
  const expenses = allExpenses
    .filter((e) => e.cycleId === cycle.id)
    .sort((a, b) => b.date.localeCompare(a.date));

  const categoryTotals = EXPENSE_CATEGORIES.reduce(
    (acc, category) => {
      acc[category] = 0;
      return acc;
    },
    {} as Record<ExpenseCategory, number>
  );

  let totalExpense = 0;
  for (const exp of expenses) {
    totalExpense += exp.amount;
    categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
  }

  const hasEstimate =
    cycle.estimatedHarvest !== null &&
    cycle.estimatedHarvest !== undefined &&
    Number.isFinite(cycle.estimatedHarvest.estimatedRevenue);

  const estimatedRevenue = hasEstimate
    ? cycle.estimatedHarvest!.estimatedRevenue
    : null;
  const estimatedYieldQty = hasEstimate ? cycle.estimatedHarvest!.yieldQty : null;
  const estimatedYieldUnit = hasEstimate ? cycle.estimatedHarvest!.yieldUnit : null;
  const estimatedNetProfit =
    estimatedRevenue !== null ? estimatedRevenue - totalExpense : null;

  const hasActual =
    cycle.actualHarvest !== null &&
    cycle.actualHarvest !== undefined &&
    Number.isFinite(cycle.actualHarvest.actualRevenue);

  const actualRevenue = hasActual ? cycle.actualHarvest!.actualRevenue : null;
  const actualYieldQty = hasActual ? cycle.actualHarvest!.yieldQty : null;
  const actualYieldUnit = hasActual ? cycle.actualHarvest!.yieldUnit : null;
  const actualNetProfit =
    actualRevenue !== null ? actualRevenue - totalExpense : null;

  const acres = cycle.plotSizeAcres > 0 ? cycle.plotSizeAcres : 1;
  const expensePerAcre = totalExpense / acres;
  const estimatedProfitPerAcre =
    estimatedNetProfit !== null ? estimatedNetProfit / acres : null;
  const actualProfitPerAcre =
    actualNetProfit !== null ? actualNetProfit / acres : null;

  // Break-Even Calculator:
  // Uses Actual price & yield when actual harvest is recorded; otherwise uses Expected price & yield.
  let breakEvenBasis: BreakEvenBasis = 'None';
  let breakEvenYieldQty: number | null = null;
  let breakEvenYieldUnit: YieldUnit | null = null;
  let breakEvenPricePerUnit: number | null = null;
  let impliedSellingPricePerUnit: number | null = null;

  if (
    hasActual &&
    actualYieldQty !== null &&
    actualYieldQty > 0 &&
    actualRevenue !== null
  ) {
    breakEvenBasis = 'Actual';
    breakEvenYieldUnit = actualYieldUnit;
    breakEvenPricePerUnit = totalExpense / actualYieldQty;
    if (actualRevenue > 0) {
      impliedSellingPricePerUnit = actualRevenue / actualYieldQty;
      breakEvenYieldQty = totalExpense / impliedSellingPricePerUnit;
    }
  } else if (
    hasEstimate &&
    estimatedYieldQty !== null &&
    estimatedYieldQty > 0 &&
    estimatedRevenue !== null
  ) {
    breakEvenBasis = 'Estimated';
    breakEvenYieldUnit = estimatedYieldUnit;
    breakEvenPricePerUnit = totalExpense / estimatedYieldQty;
    if (estimatedRevenue > 0) {
      impliedSellingPricePerUnit = estimatedRevenue / estimatedYieldQty;
      breakEvenYieldQty = totalExpense / impliedSellingPricePerUnit;
    }
  }

  let breakEvenStatus: BreakEvenStatus = 'Pending';
  if (hasActual && actualRevenue !== null) {
    breakEvenStatus =
      actualRevenue >= totalExpense ? 'Above Break-Even' : 'Below Break-Even';
  } else if (hasEstimate && estimatedRevenue !== null) {
    breakEvenStatus =
      estimatedRevenue >= totalExpense
        ? 'On Track (Est.)'
        : 'Below Est. Break-Even';
  }

  return {
    cycle,
    expenses,
    totalExpense,
    categoryTotals,
    hasEstimate,
    estimatedYieldQty,
    estimatedYieldUnit,
    estimatedRevenue,
    estimatedNetProfit,
    hasActual,
    actualYieldQty,
    actualYieldUnit,
    actualRevenue,
    actualNetProfit,
    expensePerAcre,
    estimatedProfitPerAcre,
    actualProfitPerAcre,
    breakEvenBasis,
    breakEvenYieldQty,
    breakEvenYieldUnit,
    breakEvenPricePerUnit,
    impliedSellingPricePerUnit,
    breakEvenStatus,
    status: hasActual ? 'Completed' : 'Ongoing',
  };
}

export function computeDashboardMetrics(
  summaries: CycleSummary[],
  currency: string
): DashboardMetrics {
  const scoped = summaries.filter((s) => s.cycle.currency === currency);

  let totalExpense = 0;
  let estimatedRevenue = 0;
  let actualRevenue = 0;
  let completedExpense = 0;
  let completedCount = 0;
  let ongoingCount = 0;
  let totalAcres = 0;
  let hasAnyEstimate = false;
  let hasAnyActual = false;

  for (const s of scoped) {
    totalExpense += s.totalExpense;
    totalAcres += s.cycle.plotSizeAcres;

    if (s.hasEstimate && s.estimatedRevenue !== null) {
      estimatedRevenue += s.estimatedRevenue;
      hasAnyEstimate = true;
    }

    if (s.hasActual && s.actualRevenue !== null) {
      actualRevenue += s.actualRevenue;
      completedExpense += s.totalExpense;
      completedCount += 1;
      hasAnyActual = true;
    } else {
      ongoingCount += 1;
    }
  }

  // Strictly separate Estimated Revenue and Actual Revenue: never mix them.
  const estimatedNetProfit = estimatedRevenue - totalExpense;
  const actualNetProfit = actualRevenue - totalExpense;
  const completedActualNetProfit = actualRevenue - completedExpense;

  return {
    currency,
    totalExpense,
    estimatedRevenue,
    actualRevenue,
    estimatedNetProfit,
    actualNetProfit,
    completedActualNetProfit,
    completedExpense,
    completedCount,
    ongoingCount,
    totalAcres,
    hasAnyEstimate,
    hasAnyActual,
  };
}

export function extractSeasonGroup(season: string): string {
  const trimmed = season.trim();
  if (!trimmed) return 'Other';
  const firstWord = trimmed.split(/\s+/)[0];
  return firstWord || trimmed;
}
