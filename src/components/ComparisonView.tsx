import { useMemo, useState } from 'react';
import { EXPENSE_CATEGORIES } from '../data/sampleData';
import { Translations } from '../i18n/translations';
import { CycleSummary, NavSection } from '../types/ledger';
import { extractSeasonGroup } from '../utils/calculations';
import { formatCurrency } from '../utils/format';
import { ComparisonTable } from './ComparisonTable';
import { ExpenseChartsSection } from './ExpenseChartsSection';

interface ComparisonViewProps {
  summaries: CycleSummary[];
  onEditCycle: (cycleId: string) => void;
  onNavigateCycle: (cycleId: string, section: NavSection) => void;
  onOpenNewCycle: () => void;
  t: Translations;
}

type StageFilter = 'all' | 'Completed' | 'Ongoing';
type SortKey = 'newest' | 'actualProfit' | 'estimatedProfit' | 'expense' | 'acres';

export function ComparisonView({
  summaries,
  onEditCycle,
  onNavigateCycle,
  onOpenNewCycle,
  t,
}: ComparisonViewProps) {
  const [seasonFilter, setSeasonFilter] = useState<string>('all');
  const [stageFilter, setStageFilter] = useState<StageFilter>('all');
  const [sortBy, setSortBy] = useState<SortKey>('newest');

  const seasonGroups = useMemo(() => {
    const groups = new Set<string>();
    for (const s of summaries) {
      groups.add(extractSeasonGroup(s.cycle.season));
    }
    return Array.from(groups);
  }, [summaries]);

  const filteredAndSorted = useMemo(() => {
    const filtered = summaries.filter((s) => {
      if (
        seasonFilter !== 'all' &&
        extractSeasonGroup(s.cycle.season) !== seasonFilter
      ) {
        return false;
      }
      if (stageFilter !== 'all' && s.status !== stageFilter) {
        return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'actualProfit') {
        const av = a.actualNetProfit ?? Number.NEGATIVE_INFINITY;
        const bv = b.actualNetProfit ?? Number.NEGATIVE_INFINITY;
        return bv - av;
      }
      if (sortBy === 'estimatedProfit') {
        const av = a.estimatedNetProfit ?? Number.NEGATIVE_INFINITY;
        const bv = b.estimatedNetProfit ?? Number.NEGATIVE_INFINITY;
        return bv - av;
      }
      if (sortBy === 'expense') {
        return b.totalExpense - a.totalExpense;
      }
      if (sortBy === 'acres') {
        return b.cycle.plotSizeAcres - a.cycle.plotSizeAcres;
      }
      return b.cycle.createdAt.localeCompare(a.cycle.createdAt);
    });
  }, [summaries, seasonFilter, stageFilter, sortBy]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {t.comparisonTitle}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.comparisonSubtitle}</p>
        </div>

        <button
          type="button"
          onClick={onOpenNewCycle}
          className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg self-start sm:self-auto whitespace-nowrap cursor-pointer"
        >
          + {t.addCropCycleBtn}
        </button>
      </div>

      {/* Filter & Sort Bar */}
      <section className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label={t.colStage}
            className="inline-flex items-center p-1 bg-slate-100 rounded-lg"
          >
            {(['all', 'Completed', 'Ongoing'] as StageFilter[]).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStageFilter(st)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                  stageFilter === st
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {st === 'all'
                  ? t.allStages
                  : st === 'Completed'
                    ? t.stageCompleted
                    : t.stageOngoing}
              </button>
            ))}
          </div>

          {seasonGroups.length > 0 && (
            <div className="flex items-center gap-2">
              <label
                htmlFor="comp-season-filter"
                className="text-xs font-medium text-slate-600 whitespace-nowrap"
              >
                {t.seasonFilterLabel}
              </label>
              <select
                id="comp-season-filter"
                value={seasonFilter}
                onChange={(e) => setSeasonFilter(e.target.value)}
                className="min-h-[36px] px-3 py-1 text-xs font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
              >
                <option value="all">{t.allSeasons}</option>
                {seasonGroups.map((grp) => (
                  <option key={grp} value={grp}>
                    {grp}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="comp-sort"
            className="text-xs font-medium text-slate-600 whitespace-nowrap"
          >
            {t.sortByLabel}
          </label>
          <select
            id="comp-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="min-h-[36px] px-3 py-1 text-xs font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
          >
            <option value="newest">{t.sortNewest}</option>
            <option value="actualProfit">{t.sortActualProfit}</option>
            <option value="estimatedProfit">{t.sortEstProfit}</option>
            <option value="expense">{t.sortExpense}</option>
            <option value="acres">{t.sortAcres}</option>
          </select>
        </div>
      </section>

      {/* Main Comparison Matrix */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="font-display text-base font-semibold text-slate-900">
            {t.profitMatrixTitle} ({filteredAndSorted.length})
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.profitMatrixSub}</p>
        </div>

        <ComparisonTable
          summaries={filteredAndSorted}
          showPerAcre={true}
          onEditCycle={onEditCycle}
          onNavigateCycle={onNavigateCycle}
          t={t}
        />
      </section>

      {filteredAndSorted.length > 0 && (
        <ExpenseChartsSection
          summaries={filteredAndSorted}
          currency={filteredAndSorted[0].cycle.currency}
          t={t}
        />
      )}

      {filteredAndSorted.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200">
            <h2 className="font-display text-base font-semibold text-slate-900">
              {t.catBreakdownTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.catBreakdownSub}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600">
                  <th className="py-3 px-4 whitespace-nowrap">
                    {t.colCropSeason}
                  </th>
                  {EXPENSE_CATEGORIES.map((cat) => (
                    <th
                      key={cat}
                      className="py-3 px-4 text-right whitespace-nowrap"
                    >
                      {t.categories[cat]}
                    </th>
                  ))}
                  <th className="py-3 px-4 text-right whitespace-nowrap">
                    {t.colTotalExpense}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filteredAndSorted.map((s) => {
                  const cur = s.cycle.currency;
                  return (
                    <tr
                      key={s.cycle.id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="font-medium text-slate-900">
                          {s.cycle.cropName}
                        </div>
                        <div className="text-xs text-slate-500">
                          {s.cycle.season}
                        </div>
                      </td>
                      {EXPENSE_CATEGORIES.map((cat) => {
                        const val = s.categoryTotals[cat] || 0;
                        return (
                          <td
                            key={cat}
                            className={`py-3 px-4 text-right font-mono tabular-nums whitespace-nowrap ${
                              val === 0 ? 'text-slate-300' : 'text-slate-700'
                            }`}
                          >
                            {val === 0 ? '—' : formatCurrency(val, cur)}
                          </td>
                        );
                      })}
                      <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                        {formatCurrency(s.totalExpense, cur)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
