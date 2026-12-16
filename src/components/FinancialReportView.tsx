import { useMemo, useState } from 'react';
import { Download, Printer } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { CycleSummary } from '../types/ledger';
import {
  computeDashboardMetrics,
  extractSeasonGroup,
} from '../utils/calculations';
import {
  formatCurrency,
  formatDate,
  formatNumber,
  formatSignedCurrency,
  getTodayISO,
} from '../utils/format';

interface FinancialReportViewProps {
  summaries: CycleSummary[];
  currencies: string[];
  selectedCurrency: string;
  onSelectCurrency: (currency: string) => void;
  t: Translations;
}

type StageFilter = 'all' | 'Completed' | 'Ongoing';

function escapeCsvField(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function FinancialReportView({
  summaries,
  currencies,
  selectedCurrency,
  onSelectCurrency,
  t,
}: FinancialReportViewProps) {
  const [seasonFilter, setSeasonFilter] = useState<string>('all');
  const [stageFilter, setStageFilter] = useState<StageFilter>('all');

  const cur = currencies.includes(selectedCurrency)
    ? selectedCurrency
    : currencies[0] || '₹';

  const currencyScoped = useMemo(
    () => summaries.filter((s) => s.cycle.currency === cur),
    [summaries, cur]
  );

  const seasonGroups = useMemo(() => {
    const groups = new Set<string>();
    for (const s of currencyScoped) {
      groups.add(extractSeasonGroup(s.cycle.season));
    }
    return Array.from(groups);
  }, [currencyScoped]);

  const filteredSummaries = useMemo(() => {
    return currencyScoped.filter((s) => {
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
  }, [currencyScoped, seasonFilter, stageFilter]);

  const reportMetrics = useMemo(
    () => computeDashboardMetrics(filteredSummaries, cur),
    [filteredSummaries, cur]
  );

  const avgCostPerAcre =
    reportMetrics.totalAcres > 0
      ? reportMetrics.totalExpense / reportMetrics.totalAcres
      : 0;

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadCsv = () => {
    const headers = [
      'Crop Name',
      'Season',
      'Stage',
      'Acreage (acres)',
      'Currency',
      'Total Cost',
      'Cost per Acre',
      'Estimated Yield',
      'Estimated Revenue',
      'Actual Yield',
      'Actual Revenue',
      'Actual Net Profit/Loss',
      'Break-Even Yield',
      'Break-Even Price per Unit',
      'Break-Even Basis',
      'Break-Even Status',
    ];

    const rows = filteredSummaries.map((s) => [
      s.cycle.cropName,
      s.cycle.season,
      s.status,
      s.cycle.plotSizeAcres,
      s.cycle.currency,
      s.totalExpense.toFixed(2),
      s.expensePerAcre.toFixed(2),
      s.hasEstimate && s.estimatedYieldQty !== null
        ? `${s.estimatedYieldQty} ${s.estimatedYieldUnit}`
        : '',
      s.hasEstimate && s.estimatedRevenue !== null
        ? s.estimatedRevenue.toFixed(2)
        : '',
      s.hasActual && s.actualYieldQty !== null
        ? `${s.actualYieldQty} ${s.actualYieldUnit}`
        : '',
      s.hasActual && s.actualRevenue !== null
        ? s.actualRevenue.toFixed(2)
        : '',
      s.actualNetProfit !== null ? s.actualNetProfit.toFixed(2) : '',
      s.breakEvenYieldQty !== null
        ? `${s.breakEvenYieldQty.toFixed(2)} ${s.breakEvenYieldUnit}`
        : '',
      s.breakEvenPricePerUnit !== null
        ? s.breakEvenPricePerUnit.toFixed(2)
        : '',
      s.breakEvenBasis,
      s.breakEvenStatus,
    ]);

    const csvLines = [
      headers.map(escapeCsvField).join(','),
      ...rows.map((r) => r.map(escapeCsvField).join(',')),
    ];
    const csvContent = `\uFEFF${csvLines.join('\r\n')}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute(
      'download',
      `cropledger-financial-report-${getTodayISO()}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {t.reportTitle}
          </h1>
          <p className="mt-1 text-sm text-slate-600 flex flex-wrap items-center gap-x-2">
            <span>
              {t.generatedLabel} {formatDate(getTodayISO())}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {seasonFilter === 'all' ? t.allSeasons : seasonFilter}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {stageFilter === 'all'
                ? t.allStages
                : stageFilter === 'Completed'
                  ? t.stageCompleted
                  : t.stageOngoing}
            </span>
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleDownloadCsv}
            disabled={filteredSummaries.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4 text-slate-500" aria-hidden="true" />
            <span>{t.downloadCsv}</span>
          </button>

          <button
            type="button"
            onClick={handlePrintPdf}
            disabled={filteredSummaries.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>{t.printSavePdf}</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <section className="no-print bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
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
                htmlFor="report-season-filter"
                className="text-xs font-medium text-slate-600 whitespace-nowrap"
              >
                {t.seasonFilterLabel}
              </label>
              <select
                id="report-season-filter"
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

        {currencies.length > 1 && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-600">
              {t.currencyFilterLabel}
            </span>
            <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg">
              {currencies.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => onSelectCurrency(c)}
                  className={`px-3 py-1 text-xs font-medium rounded-md cursor-pointer ${
                    c === cur
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Report Summary Metrics */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 bg-white border border-slate-200 rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200 overflow-hidden">
        <div className="p-4">
          <div className="text-xs text-slate-500">{t.reportTotalAcreage}</div>
          <div className="mt-1.5 font-mono text-lg font-semibold text-slate-900 tabular-nums">
            {formatNumber(reportMetrics.totalAcres)} {t.acresUnit}
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs text-slate-500">{t.reportTotalCost}</div>
          <div className="mt-1.5 font-mono text-lg font-semibold text-slate-900 tabular-nums">
            {formatCurrency(reportMetrics.totalExpense, cur)}
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs text-slate-500">{t.reportAvgCostAcre}</div>
          <div className="mt-1.5 font-mono text-lg font-semibold text-slate-900 tabular-nums">
            {formatCurrency(Math.round(avgCostPerAcre), cur)}
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs text-slate-500">{t.reportEstRevenue}</div>
          <div className="mt-1.5 font-mono text-lg font-semibold text-slate-900 tabular-nums">
            {reportMetrics.hasAnyEstimate
              ? formatCurrency(reportMetrics.estimatedRevenue, cur)
              : '—'}
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs text-slate-500">{t.reportActRevenue}</div>
          <div className="mt-1.5 font-mono text-lg font-semibold text-slate-900 tabular-nums">
            {reportMetrics.hasAnyActual
              ? formatCurrency(reportMetrics.actualRevenue, cur)
              : '—'}
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs text-slate-500">{t.reportActNetPL}</div>
          <div
            className={`mt-1.5 font-mono text-lg font-semibold tabular-nums ${
              !reportMetrics.hasAnyActual
                ? 'text-slate-400'
                : reportMetrics.actualNetProfit >= 0
                  ? 'text-emerald-700'
                  : 'text-red-700'
            }`}
          >
            {reportMetrics.hasAnyActual
              ? formatSignedCurrency(reportMetrics.actualNetProfit, cur)
              : '—'}
          </div>
        </div>
      </section>

      {/* Summary Report Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="font-display text-base font-semibold text-slate-900">
            {t.reportTableTitle}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.reportTableSub}</p>
        </div>

        {filteredSummaries.length === 0 ? (
          <div className="py-12 px-6 text-center text-sm text-slate-500">
            {t.noMatchingReport}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600">
                  <th className="py-3 px-4 whitespace-nowrap">
                    {t.colCropSeason}
                  </th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">
                    {t.colAcreage}
                  </th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">
                    {t.colTotalCost}
                  </th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">
                    {t.colCostPerAcre}
                  </th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">
                    {t.reportEstRevenue}
                  </th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">
                    {t.reportActRevenue}
                  </th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">
                    {t.reportActNetPL}
                  </th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">
                    {t.colBreakEvenStatus}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filteredSummaries.map((s) => {
                  const shortUnit = s.breakEvenYieldUnit
                    ? t.shortUnits[s.breakEvenYieldUnit]
                    : '';
                  const isPositiveBe =
                    s.breakEvenStatus === 'Above Break-Even' ||
                    s.breakEvenStatus === 'On Track (Est.)';
                  const isNegativeBe =
                    s.breakEvenStatus === 'Below Break-Even' ||
                    s.breakEvenStatus === 'Below Est. Break-Even';

                  return (
                    <tr
                      key={s.cycle.id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="py-3.5 px-4 align-top">
                        <div className="font-medium text-slate-900">
                          {s.cycle.cropName}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-500">
                          {s.cycle.season} ·{' '}
                          {s.status === 'Completed'
                            ? t.stageCompleted
                            : t.stageOngoing}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-right align-top font-mono tabular-nums text-slate-700 whitespace-nowrap">
                        {formatNumber(s.cycle.plotSizeAcres)} {t.acresUnit}
                      </td>

                      <td className="py-3.5 px-4 text-right align-top font-mono tabular-nums font-medium text-slate-900 whitespace-nowrap">
                        {formatCurrency(s.totalExpense, cur)}
                      </td>

                      <td className="py-3.5 px-4 text-right align-top font-mono tabular-nums text-slate-700 whitespace-nowrap">
                        {formatCurrency(Math.round(s.expensePerAcre), cur)}
                        {t.perAcreSuffix}
                      </td>

                      <td className="py-3.5 px-4 text-right align-top font-mono tabular-nums text-slate-800 whitespace-nowrap">
                        {s.hasEstimate && s.estimatedRevenue !== null
                          ? formatCurrency(s.estimatedRevenue, cur)
                          : '—'}
                      </td>

                      <td className="py-3.5 px-4 text-right align-top font-mono tabular-nums font-medium text-slate-900 whitespace-nowrap">
                        {s.hasActual && s.actualRevenue !== null
                          ? formatCurrency(s.actualRevenue, cur)
                          : t.pending}
                      </td>

                      <td className="py-3.5 px-4 text-right align-top whitespace-nowrap">
                        {s.actualNetProfit !== null ? (
                          <span
                            className={`font-mono tabular-nums font-semibold ${
                              s.actualNetProfit >= 0
                                ? 'text-emerald-700'
                                : 'text-red-700'
                            }`}
                          >
                            {formatSignedCurrency(s.actualNetProfit, cur)}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">—</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-right align-top whitespace-nowrap">
                        <div
                          className={`text-xs font-semibold ${
                            isPositiveBe
                              ? 'text-emerald-700'
                              : isNegativeBe
                                ? 'text-red-700'
                                : 'text-slate-500'
                          }`}
                        >
                          {t.breakEvenStatuses[s.breakEvenStatus]}
                        </div>
                        {s.breakEvenYieldQty !== null &&
                          s.breakEvenPricePerUnit !== null && (
                            <div className="mt-0.5 text-xs text-slate-500 font-mono tabular-nums">
                              {formatNumber(s.breakEvenYieldQty, 1)}{' '}
                              {shortUnit} @{' '}
                              {formatCurrency(
                                Math.round(s.breakEvenPricePerUnit),
                                cur
                              )}
                              /{shortUnit}
                            </div>
                          )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-slate-300 bg-slate-50 text-sm font-semibold text-slate-900">
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {t.reportTotalRow(filteredSummaries.length)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                    {formatNumber(reportMetrics.totalAcres)} {t.acresUnit}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                    {formatCurrency(reportMetrics.totalExpense, cur)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                    {formatCurrency(Math.round(avgCostPerAcre), cur)}
                    {t.perAcreSuffix}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                    {reportMetrics.hasAnyEstimate
                      ? formatCurrency(reportMetrics.estimatedRevenue, cur)
                      : '—'}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                    {reportMetrics.hasAnyActual
                      ? formatCurrency(reportMetrics.actualRevenue, cur)
                      : '—'}
                  </td>
                  <td
                    className={`py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap ${
                      !reportMetrics.hasAnyActual
                        ? 'text-slate-400'
                        : reportMetrics.actualNetProfit >= 0
                          ? 'text-emerald-700'
                          : 'text-red-700'
                    }`}
                  >
                    {reportMetrics.hasAnyActual
                      ? formatSignedCurrency(reportMetrics.actualNetProfit, cur)
                      : '—'}
                  </td>
                  <td className="py-3.5 px-4 text-right text-xs font-normal text-slate-500 whitespace-nowrap">
                    {t.harvestedOngoingSummary(
                      reportMetrics.completedCount,
                      reportMetrics.ongoingCount
                    )}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
