import { Pencil } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { CycleSummary, NavSection } from '../types/ledger';
import {
  formatCurrency,
  formatNumber,
  formatSignedCurrency,
} from '../utils/format';

interface ComparisonTableProps {
  summaries: CycleSummary[];
  showPerAcre?: boolean;
  onEditCycle: (cycleId: string) => void;
  onNavigateCycle: (cycleId: string, section: NavSection) => void;
  t: Translations;
}

export function ComparisonTable({
  summaries,
  showPerAcre = false,
  onEditCycle,
  onNavigateCycle,
  t,
}: ComparisonTableProps) {
  if (summaries.length === 0) {
    return (
      <div className="py-12 px-6 text-center text-sm text-slate-500">
        {t.noMatchingCycles}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600">
            <th className="py-3 px-4 whitespace-nowrap">{t.colCropSeason}</th>
            <th className="py-3 px-4 whitespace-nowrap">{t.colStage}</th>
            <th className="py-3 px-4 text-right whitespace-nowrap">
              {t.colTotalExpense}
            </th>
            <th className="py-3 px-4 text-right whitespace-nowrap">
              {t.colEstRevenue}
            </th>
            <th className="py-3 px-4 text-right whitespace-nowrap">
              {t.colEstNetPL}
            </th>
            <th className="py-3 px-4 text-right whitespace-nowrap">
              {t.colActualSales}
            </th>
            <th className="py-3 px-4 text-right whitespace-nowrap">
              {t.colActualNetPL}
            </th>
            <th className="py-3 px-4 text-right whitespace-nowrap">
              {t.colBreakEven}
            </th>
            <th className="py-3 px-4 text-right whitespace-nowrap">
              {t.colActions}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 text-sm">
          {summaries.map((s) => {
            const { cycle } = s;
            const cur = cycle.currency;
            const shortUnit = s.breakEvenYieldUnit
              ? t.shortUnits[s.breakEvenYieldUnit]
              : '';

            return (
              <tr
                key={cycle.id}
                className="hover:bg-slate-50/80 transition-colors"
              >
                <td className="py-3.5 px-4 align-top">
                  <div className="font-medium text-slate-900">
                    {cycle.cropName}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500 flex items-center gap-1.5 whitespace-nowrap">
                    <span>{cycle.season}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {formatNumber(cycle.plotSizeAcres)} {t.acresUnit}
                    </span>
                  </div>
                </td>

                <td className="py-3.5 px-4 align-top whitespace-nowrap">
                  <span
                    className={`text-xs font-semibold ${
                      s.status === 'Completed'
                        ? 'text-emerald-700'
                        : 'text-amber-700'
                    }`}
                  >
                    {s.status === 'Completed'
                      ? t.stageCompleted
                      : t.stageOngoing}
                  </span>
                  <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
                    {s.expenses.length}{' '}
                    {s.expenses.length === 1
                      ? t.expenseSingular
                      : t.expensePlural}
                  </div>
                </td>

                <td className="py-3.5 px-4 text-right align-top whitespace-nowrap">
                  <div className="font-mono tabular-nums font-medium text-slate-900">
                    {formatCurrency(s.totalExpense, cur)}
                  </div>
                  {showPerAcre && (
                    <div className="mt-0.5 text-xs text-slate-500 font-mono tabular-nums">
                      {formatCurrency(Math.round(s.expensePerAcre), cur)}
                      {t.perAcreSuffix}
                    </div>
                  )}
                </td>

                <td className="py-3.5 px-4 text-right align-top whitespace-nowrap">
                  {s.hasEstimate && s.estimatedRevenue !== null ? (
                    <>
                      <div className="font-mono tabular-nums text-slate-900">
                        {formatCurrency(s.estimatedRevenue, cur)}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
                        {formatNumber(s.estimatedYieldQty ?? 0)}{' '}
                        {s.estimatedYieldUnit
                          ? t.units[s.estimatedYieldUnit]
                          : ''}
                      </div>
                    </>
                  ) : (
                    <span className="text-xs text-slate-400">{t.notSet}</span>
                  )}
                </td>

                <td className="py-3.5 px-4 text-right align-top whitespace-nowrap">
                  {s.estimatedNetProfit !== null ? (
                    <>
                      <div
                        className={`font-mono tabular-nums font-medium ${
                          s.estimatedNetProfit >= 0
                            ? 'text-emerald-700'
                            : 'text-red-700'
                        }`}
                      >
                        {formatSignedCurrency(s.estimatedNetProfit, cur)}
                      </div>
                      {showPerAcre && s.estimatedProfitPerAcre !== null && (
                        <div className="mt-0.5 text-xs text-slate-500 font-mono tabular-nums">
                          {formatSignedCurrency(
                            Math.round(s.estimatedProfitPerAcre),
                            cur
                          )}
                          {t.perAcreSuffix}
                        </div>
                      )}
                    </>
                  ) : (
                    <span className="text-xs text-slate-400">—</span>
                  )}
                </td>

                <td className="py-3.5 px-4 text-right align-top whitespace-nowrap">
                  {s.hasActual && s.actualRevenue !== null ? (
                    <>
                      <div className="font-mono tabular-nums font-medium text-slate-900">
                        {formatCurrency(s.actualRevenue, cur)}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
                        {formatNumber(s.actualYieldQty ?? 0)}{' '}
                        {s.actualYieldUnit ? t.units[s.actualYieldUnit] : ''}
                      </div>
                    </>
                  ) : (
                    <span className="text-xs text-slate-400">{t.pending}</span>
                  )}
                </td>

                <td className="py-3.5 px-4 text-right align-top whitespace-nowrap">
                  {s.actualNetProfit !== null ? (
                    <>
                      <div
                        className={`font-mono tabular-nums font-semibold ${
                          s.actualNetProfit >= 0
                            ? 'text-emerald-700'
                            : 'text-red-700'
                        }`}
                      >
                        {formatSignedCurrency(s.actualNetProfit, cur)}
                      </div>
                      {showPerAcre && s.actualProfitPerAcre !== null && (
                        <div className="mt-0.5 text-xs text-slate-500 font-mono tabular-nums">
                          {formatSignedCurrency(
                            Math.round(s.actualProfitPerAcre),
                            cur
                          )}
                          {t.perAcreSuffix}
                        </div>
                      )}
                    </>
                  ) : (
                    <span className="text-xs text-slate-400">—</span>
                  )}
                </td>

                <td className="py-3.5 px-4 text-right align-top whitespace-nowrap">
                  {s.breakEvenBasis !== 'None' &&
                  s.breakEvenPricePerUnit !== null ? (
                    <>
                      <div className="font-mono tabular-nums font-medium text-slate-900">
                        {s.breakEvenYieldQty !== null
                          ? `${formatNumber(s.breakEvenYieldQty, 1)} ${shortUnit}`
                          : '—'}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500 font-mono tabular-nums">
                        {formatCurrency(
                          Math.round(s.breakEvenPricePerUnit),
                          cur
                        )}
                        /{shortUnit}
                        <span className="font-sans text-slate-400 ml-1">
                          (
                          {s.breakEvenBasis === 'Actual'
                            ? t.actShort
                            : t.estShort}
                          )
                        </span>
                      </div>
                    </>
                  ) : (
                    <span className="text-xs text-slate-400">{t.addYield}</span>
                  )}
                </td>

                <td className="py-3.5 px-4 text-right align-top whitespace-nowrap">
                  <div className="inline-flex items-center gap-3 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => onNavigateCycle(cycle.id, 'expenses')}
                      className="text-slate-600 hover:text-emerald-800 cursor-pointer"
                    >
                      {t.actionAddExpense}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigateCycle(cycle.id, 'harvest')}
                      className="text-slate-600 hover:text-emerald-800 cursor-pointer"
                    >
                      {t.actionHarvest}
                    </button>
                    <button
                      type="button"
                      onClick={() => onEditCycle(cycle.id)}
                      aria-label={`Edit ${cycle.cropName} ${cycle.season}`}
                      className="p-1 text-slate-400 hover:text-slate-700 rounded cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
