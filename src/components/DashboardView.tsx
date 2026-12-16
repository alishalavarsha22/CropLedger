import { useState } from 'react';
import { ArrowRight, Plus, RotateCcw } from 'lucide-react';
import { Translations } from '../i18n/translations';
import {
  CycleSummary,
  DashboardMetrics,
  Expense,
  NavSection,
} from '../types/ledger';
import {
  formatCurrency,
  formatDate,
  formatNumber,
  formatSignedCurrency,
} from '../utils/format';
import { ComparisonTable } from './ComparisonTable';
import { ExpenseChartsSection } from './ExpenseChartsSection';

interface DashboardViewProps {
  summaries: CycleSummary[];
  recentExpenses: {
    expense: Expense;
    cropName: string;
    season: string;
    currency: string;
  }[];
  currencies: string[];
  selectedCurrency: string;
  onSelectCurrency: (currency: string) => void;
  metrics: DashboardMetrics;
  onNavigate: (section: NavSection) => void;
  onNavigateCycle: (cycleId: string, section: NavSection) => void;
  onEditCycle: (cycleId: string) => void;
  onOpenNewCycle: () => void;
  onResetSampleData: () => void;
  t: Translations;
}

export function DashboardView({
  summaries,
  recentExpenses,
  currencies,
  selectedCurrency,
  onSelectCurrency,
  metrics,
  onNavigate,
  onNavigateCycle,
  onEditCycle,
  onOpenNewCycle,
  onResetSampleData,
  t,
}: DashboardViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const cur = metrics.currency;
  const scopedSummaries = summaries.filter((s) => s.cycle.currency === cur);

  return (
    <div className="space-y-8">
      {/* Page Title & Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {t.dashboardTitle}
          </h1>
          <p className="mt-1 text-sm text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>
              {scopedSummaries.length} {t.cyclesCountLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {formatNumber(metrics.totalAcres)} {t.totalAcresLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {t.harvestedOngoingSummary(
                metrics.completedCount,
                metrics.ongoingCount
              )}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {currencies.length > 1 && (
            <div
              role="group"
              aria-label={t.currencyFilterLabel}
              className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg"
            >
              {currencies.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => onSelectCurrency(c)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                    c === cur
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {confirmReset ? (
            <div className="inline-flex items-center gap-2 bg-white border border-slate-300 rounded-lg px-3 py-1.5">
              <span className="text-xs font-medium text-slate-700">
                {t.restoreSampleConfirm}
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetSampleData();
                  setConfirmReset(false);
                }}
                className="px-2.5 py-1 text-xs font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded cursor-pointer whitespace-nowrap"
              >
                {t.yesReset}
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2 py-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap"
              >
                {t.cancel}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              <span>{t.resetSampleData}</span>
            </button>
          )}
        </div>
      </div>

      {summaries.length === 0 ? (
        <section className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            {t.noCyclesTitle}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
            {t.noCyclesDesc}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenNewCycle}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{t.newCropCycle}</span>
            </button>
            <button
              type="button"
              onClick={onResetSampleData}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{t.loadSampleData}</span>
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* 5 Core Financial KPIs */}
          <section aria-label={t.dashboardTitle}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 bg-white border border-slate-200 rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200 overflow-hidden">
              <div className="p-5">
                <div className="text-xs font-medium text-slate-500">
                  {t.kpiTotalExpense}
                </div>
                <div className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                  {formatCurrency(metrics.totalExpense, cur)}
                </div>
                <div className="mt-1.5 text-xs text-slate-500">
                  {t.kpiTotalExpenseSub}
                </div>
              </div>

              <div className="p-5">
                <div className="text-xs font-medium text-slate-500">
                  {t.kpiEstRevenue}
                </div>
                <div className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                  {metrics.hasAnyEstimate
                    ? formatCurrency(metrics.estimatedRevenue, cur)
                    : '—'}
                </div>
                <div className="mt-1.5 text-xs text-amber-700">
                  {t.kpiEstRevenueSub}
                </div>
              </div>

              <div className="p-5">
                <div className="text-xs font-medium text-slate-500">
                  {t.kpiActRevenue}
                </div>
                <div className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                  {metrics.hasAnyActual
                    ? formatCurrency(metrics.actualRevenue, cur)
                    : '—'}
                </div>
                <div className="mt-1.5 text-xs text-emerald-700">
                  {t.kpiActRevenueSub(metrics.completedCount)}
                </div>
              </div>

              <div className="p-5">
                <div className="text-xs font-medium text-slate-500">
                  {t.kpiEstNetPL}
                </div>
                <div
                  className={`mt-2 font-mono text-2xl font-semibold tabular-nums ${
                    !metrics.hasAnyEstimate
                      ? 'text-slate-400'
                      : metrics.estimatedNetProfit >= 0
                        ? 'text-emerald-700'
                        : 'text-red-700'
                  }`}
                >
                  {metrics.hasAnyEstimate
                    ? formatSignedCurrency(metrics.estimatedNetProfit, cur)
                    : '—'}
                </div>
                <div className="mt-1.5 text-xs text-slate-500">
                  {metrics.hasAnyEstimate
                    ? metrics.estimatedNetProfit >= 0
                      ? t.kpiProjProfit
                      : t.kpiProjLoss
                    : t.kpiAddEstimates}
                </div>
              </div>

              <div className="p-5">
                <div className="text-xs font-medium text-slate-500">
                  {t.kpiActNetPL}
                </div>
                <div
                  className={`mt-2 font-mono text-2xl font-semibold tabular-nums ${
                    !metrics.hasAnyActual
                      ? 'text-slate-400'
                      : metrics.actualNetProfit >= 0
                        ? 'text-emerald-700'
                        : 'text-red-700'
                  }`}
                >
                  {metrics.hasAnyActual
                    ? formatSignedCurrency(metrics.actualNetProfit, cur)
                    : '—'}
                </div>
                <div className="mt-1.5 text-xs text-slate-500 tabular-nums">
                  {metrics.hasAnyActual
                    ? metrics.ongoingCount > 0
                      ? `${t.kpiHarvestedOnly}: ${formatSignedCurrency(
                          metrics.completedActualNetProfit,
                          cur
                        )}`
                      : metrics.actualNetProfit >= 0
                        ? t.kpiRealizedProfit
                        : t.kpiRealizedLoss
                    : t.kpiNoActuals}
                </div>
              </div>
            </div>
          </section>

          {/* Crop & Season Comparison Table */}
          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  {t.compSectionTitle}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {t.compSectionDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('comparison')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 hover:text-emerald-900 whitespace-nowrap cursor-pointer"
              >
                <span>{t.fullBreakdownLink}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <ComparisonTable
              summaries={scopedSummaries}
              onEditCycle={onEditCycle}
              onNavigateCycle={onNavigateCycle}
              t={t}
            />
          </section>

          {/* Expense Trends & Category Breakdown Charts */}
          <ExpenseChartsSection
            summaries={scopedSummaries}
            currency={cur}
            t={t}
          />

          {/* Quick Actions + Recent Expenses */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <section className="lg:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
                <h2 className="font-display text-base font-semibold text-slate-900">
                  {t.recentExpensesTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('expenses')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800 hover:text-emerald-900 whitespace-nowrap cursor-pointer"
                >
                  <span>{t.manageExpensesLink}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              {recentExpenses.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  {t.noExpensesYet}{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('expenses')}
                    className="text-emerald-700 font-medium hover:underline cursor-pointer"
                  >
                    {t.addFirstExpenseLink}
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-slate-200">
                  {recentExpenses
                    .slice(0, 6)
                    .map(({ expense, cropName, season, currency }) => (
                      <div
                        key={expense.id}
                        className="px-6 py-3.5 flex items-start justify-between gap-4 hover:bg-slate-50/70"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-slate-900 truncate">
                            {expense.notes || t.categories[expense.category]}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-500 flex flex-wrap items-center gap-x-1.5">
                            <span>{cropName}</span>
                            <span aria-hidden="true">·</span>
                            <span>{season}</span>
                            <span aria-hidden="true">·</span>
                            <span>{t.categories[expense.category]}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {formatDate(expense.date)}
                            </span>
                          </div>
                        </div>
                        <div className="font-mono text-sm font-medium text-slate-900 tabular-nums whitespace-nowrap shrink-0">
                          {formatCurrency(expense.amount, currency)}
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </section>

            <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6">
              <div>
                <h2 className="font-display text-base font-semibold text-slate-900">
                  {t.quickActionsTitle}
                </h2>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                  {t.quickActionsDesc}
                </p>

                <div className="mt-5 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('expenses')}
                    className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-left text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-between cursor-pointer"
                  >
                    <span>{t.actionRecordExpense}</span>
                    <ArrowRight
                      className="w-4 h-4 text-slate-500"
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('harvest')}
                    className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-left text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-between cursor-pointer"
                  >
                    <span>{t.actionUpdateHarvest}</span>
                    <ArrowRight
                      className="w-4 h-4 text-slate-500"
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenNewCycle}
                    className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-left text-emerald-800 bg-emerald-50/70 hover:bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-between cursor-pointer"
                  >
                    <span>{t.actionStartCycle}</span>
                    <Plus
                      className="w-4 h-4 text-emerald-700"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
