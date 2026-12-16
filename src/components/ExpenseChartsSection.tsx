import { useMemo, useState } from 'react';
import { EXPENSE_CATEGORIES } from '../data/sampleData';
import { Translations } from '../i18n/translations';
import { CycleSummary, ExpenseCategory } from '../types/ledger';
import { formatCurrency } from '../utils/format';

interface ExpenseChartsSectionProps {
  summaries: CycleSummary[];
  currency: string;
  t: Translations;
}

const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  Seeds: '#15803d',
  Fertiliser: '#0f766e',
  Labour: '#b45309',
  'Equipment Rental': '#334155',
  Other: '#94a3b8',
};

function formatCompactMoney(amount: number, currency: string): string {
  if (amount >= 100000) {
    return `${currency}${(amount / 100000).toFixed(1)}L`;
  }
  if (amount >= 1000) {
    return `${currency}${Math.round(amount / 1000)}k`;
  }
  return `${currency}${Math.round(amount)}`;
}

export function ExpenseChartsSection({
  summaries,
  currency,
  t,
}: ExpenseChartsSectionProps) {
  const [hoveredCategory, setHoveredCategory] =
    useState<ExpenseCategory | null>(null);
  const [hoveredSeason, setHoveredSeason] = useState<string | null>(null);

  const scoped = useMemo(
    () => summaries.filter((s) => s.cycle.currency === currency),
    [summaries, currency]
  );

  const categoryData = useMemo(() => {
    const totals: Record<ExpenseCategory, number> = {
      Seeds: 0,
      Fertiliser: 0,
      Labour: 0,
      'Equipment Rental': 0,
      Other: 0,
    };
    let grandTotal = 0;

    for (const s of scoped) {
      for (const cat of EXPENSE_CATEGORIES) {
        const val = s.categoryTotals[cat] || 0;
        totals[cat] += val;
        grandTotal += val;
      }
    }

    return {
      grandTotal,
      rows: EXPENSE_CATEGORIES.map((cat) => ({
        category: cat,
        amount: totals[cat],
        percent: grandTotal > 0 ? (totals[cat] / grandTotal) * 100 : 0,
        color: CATEGORY_COLORS[cat],
      })),
    };
  }, [scoped]);

  const seasonData = useMemo(() => {
    const map = new Map<
      string,
      {
        season: string;
        total: number;
        createdAt: string;
        crops: string[];
        categories: Record<ExpenseCategory, number>;
      }
    >();

    for (const s of scoped) {
      const key = s.cycle.season.trim() || 'Unspecified';
      const existing = map.get(key) || {
        season: key,
        total: 0,
        createdAt: s.cycle.createdAt,
        crops: [],
        categories: {
          Seeds: 0,
          Fertiliser: 0,
          Labour: 0,
          'Equipment Rental': 0,
          Other: 0,
        },
      };

      existing.total += s.totalExpense;
      existing.crops.push(s.cycle.cropName);
      if (s.cycle.createdAt < existing.createdAt) {
        existing.createdAt = s.cycle.createdAt;
      }
      for (const cat of EXPENSE_CATEGORIES) {
        existing.categories[cat] += s.categoryTotals[cat] || 0;
      }
      map.set(key, existing);
    }

    const list = Array.from(map.values()).sort((a, b) =>
      a.createdAt.localeCompare(b.createdAt)
    );

    const maxSeasonTotal = Math.max(1, ...list.map((item) => item.total));

    return { list, maxSeasonTotal };
  }, [scoped]);

  if (scoped.length === 0) {
    return null;
  }

  const activeSeasonItem =
    seasonData.list.find((item) => item.season === hoveredSeason) || null;

  return (
    <section
      aria-label={t.chartsTitle}
      className="bg-white border border-slate-200 rounded-xl overflow-hidden"
    >
      <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-slate-900">
            {t.chartsTitle}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.chartsSubtitle} ({currency}).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
          {EXPENSE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onMouseEnter={() => setHoveredCategory(cat)}
              onMouseLeave={() => setHoveredCategory(null)}
              onFocus={() => setHoveredCategory(cat)}
              onBlur={() => setHoveredCategory(null)}
              className={`inline-flex items-center gap-1.5 transition-opacity cursor-default ${
                hoveredCategory && hoveredCategory !== cat
                  ? 'opacity-40'
                  : 'opacity-100'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-xs shrink-0"
                style={{ backgroundColor: CATEGORY_COLORS[cat] }}
                aria-hidden="true"
              />
              <span>{t.categories[cat]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        {/* Left: Category Split */}
        <div className="p-6">
          <div className="flex items-baseline justify-between gap-2 mb-4">
            <h3 className="text-sm font-semibold text-slate-900">
              {t.spendByCategory}
            </h3>
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
              {t.totalLabel}: {formatCurrency(categoryData.grandTotal, currency)}
            </span>
          </div>

          {categoryData.grandTotal === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              {t.noExpensesCurrency} {currency}.
            </div>
          ) : (
            <div className="space-y-4">
              <div
                className="h-3.5 w-full bg-slate-100 rounded-md overflow-hidden flex"
                role="img"
                aria-label={t.spendByCategory}
              >
                {categoryData.rows.map((row) =>
                  row.percent > 0 ? (
                    <div
                      key={row.category}
                      onMouseEnter={() => setHoveredCategory(row.category)}
                      onMouseLeave={() => setHoveredCategory(null)}
                      style={{
                        width: `${row.percent}%`,
                        backgroundColor: row.color,
                      }}
                      className={`h-full transition-opacity ${
                        hoveredCategory && hoveredCategory !== row.category
                          ? 'opacity-35'
                          : 'opacity-100'
                      }`}
                      title={`${t.categories[row.category]}: ${formatCurrency(
                        row.amount,
                        currency
                      )} (${row.percent.toFixed(1)}%)`}
                    />
                  ) : null
                )}
              </div>

              <div className="space-y-3 pt-1">
                {categoryData.rows.map((row) => {
                  const isDimmed =
                    hoveredCategory !== null &&
                    hoveredCategory !== row.category;
                  return (
                    <div
                      key={row.category}
                      onMouseEnter={() => setHoveredCategory(row.category)}
                      onMouseLeave={() => setHoveredCategory(null)}
                      className={`transition-opacity ${
                        isDimmed ? 'opacity-45' : 'opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-medium text-slate-700 flex items-center gap-2">
                          <span
                            className="w-2 h-2 rounded-xs shrink-0"
                            style={{ backgroundColor: row.color }}
                            aria-hidden="true"
                          />
                          <span>{t.categories[row.category]}</span>
                        </span>
                        <span className="font-mono tabular-nums text-slate-900">
                          {formatCurrency(row.amount, currency)}{' '}
                          <span className="text-slate-500">
                            ({row.percent.toFixed(0)}%)
                          </span>
                        </span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-sm overflow-hidden">
                        <div
                          className="h-full rounded-sm transition-all"
                          style={{
                            width: `${row.percent}%`,
                            backgroundColor: row.color,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right: Expenses Across Seasons */}
        <div className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-4">
              <h3 className="text-sm font-semibold text-slate-900">
                {t.expensesAcrossSeasons}
              </h3>
              <span className="text-xs text-slate-500 tabular-nums">
                {activeSeasonItem
                  ? `${activeSeasonItem.season}: ${formatCurrency(
                      activeSeasonItem.total,
                      currency
                    )}`
                  : `${seasonData.list.length} ${
                      seasonData.list.length === 1
                        ? t.seasonSingular
                        : t.seasonPlural
                    }`}
              </span>
            </div>

            {categoryData.grandTotal === 0 ? (
              <div className="py-10 text-center text-sm text-slate-500">
                {t.logExpensesTrend}
              </div>
            ) : (
              <div className="pt-2">
                <div className="relative h-52 flex items-end gap-4 sm:gap-6 border-b border-slate-200 pb-0 pl-12 pr-2">
                  {[0, 0.5, 1].map((ratio) => (
                    <div
                      key={ratio}
                      style={{ bottom: `${ratio * 100}%` }}
                      className="absolute inset-x-0 pointer-events-none flex items-center"
                    >
                      <span className="w-10 text-right pr-2 font-mono text-[11px] text-slate-400 tabular-nums -translate-y-1/2">
                        {formatCompactMoney(
                          seasonData.maxSeasonTotal * ratio,
                          currency
                        )}
                      </span>
                      <div className="flex-1 border-t border-dashed border-slate-200" />
                    </div>
                  ))}

                  {seasonData.list.map((item) => {
                    const barHeightPct =
                      (item.total / seasonData.maxSeasonTotal) * 100;
                    const isSeasonActive = hoveredSeason === item.season;

                    return (
                      <div
                        key={item.season}
                        onMouseEnter={() => setHoveredSeason(item.season)}
                        onMouseLeave={() => setHoveredSeason(null)}
                        className="relative z-10 flex-1 h-full flex flex-col justify-end items-center group"
                      >
                        <div className="mb-1.5 font-mono text-[11px] font-medium text-slate-700 tabular-nums whitespace-nowrap">
                          {formatCompactMoney(item.total, currency)}
                        </div>
                        <div
                          style={{
                            height: `${Math.max(
                              barHeightPct,
                              item.total > 0 ? 4 : 0
                            )}%`,
                          }}
                          className={`w-full max-w-[56px] rounded-t-md overflow-hidden flex flex-col-reverse transition-opacity ${
                            hoveredSeason && !isSeasonActive
                              ? 'opacity-60'
                              : 'opacity-100'
                          }`}
                        >
                          {EXPENSE_CATEGORIES.map((cat) => {
                            const catVal = item.categories[cat];
                            if (catVal <= 0 || item.total <= 0) return null;
                            const segPct = (catVal / item.total) * 100;
                            const isDimmed =
                              hoveredCategory !== null &&
                              hoveredCategory !== cat;

                            return (
                              <div
                                key={cat}
                                style={{
                                  height: `${segPct}%`,
                                  backgroundColor: CATEGORY_COLORS[cat],
                                }}
                                className={`w-full transition-opacity ${
                                  isDimmed ? 'opacity-30' : 'opacity-100'
                                }`}
                                title={`${item.season} · ${
                                  t.categories[cat]
                                }: ${formatCurrency(catVal, currency)}`}
                              />
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-start gap-4 sm:gap-6 pl-12 pr-2 pt-2.5">
                  {seasonData.list.map((item) => (
                    <div
                      key={item.season}
                      className="flex-1 text-center min-w-0"
                    >
                      <div className="text-xs font-medium text-slate-800 truncate">
                        {item.season}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {item.crops.join(', ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
