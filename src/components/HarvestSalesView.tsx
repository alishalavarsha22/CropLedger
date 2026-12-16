import React, { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { YIELD_UNITS } from '../data/sampleData';
import { Translations } from '../i18n/translations';
import {
  ActualHarvest,
  CycleSummary,
  EstimatedHarvest,
  YieldUnit,
} from '../types/ledger';
import {
  formatCurrency,
  formatNumber,
  formatSignedCurrency,
  getTodayISO,
} from '../utils/format';

interface HarvestSalesViewProps {
  summaries: CycleSummary[];
  selectedCycleId: string;
  onSelectCycleId: (cycleId: string) => void;
  onSaveEstimate: (cycleId: string, estimate: EstimatedHarvest | null) => void;
  onSaveActual: (cycleId: string, actual: ActualHarvest | null) => void;
  onOpenNewCycle: () => void;
  t: Translations;
}

export function HarvestSalesView({
  summaries,
  selectedCycleId,
  onSelectCycleId,
  onSaveEstimate,
  onSaveActual,
  onOpenNewCycle,
  t,
}: HarvestSalesViewProps) {
  const activeSummary =
    summaries.find((s) => s.cycle.id === selectedCycleId) || summaries[0];

  const [estQty, setEstQty] = useState('');
  const [estUnit, setEstUnit] = useState<YieldUnit>('Quintals');
  const [estRevenue, setEstRevenue] = useState('');
  const [estNotes, setEstNotes] = useState('');
  const [estMessage, setEstMessage] = useState('');
  const [estError, setEstError] = useState('');

  const [actQty, setActQty] = useState('');
  const [actUnit, setActUnit] = useState<YieldUnit>('Quintals');
  const [actRevenue, setActRevenue] = useState('');
  const [actDate, setActDate] = useState(getTodayISO());
  const [actNotes, setActNotes] = useState('');
  const [actMessage, setActMessage] = useState('');
  const [actError, setActError] = useState('');

  useEffect(() => {
    if (!activeSummary) return;
    const { estimatedHarvest, actualHarvest } = activeSummary.cycle;

    if (estimatedHarvest) {
      setEstQty(String(estimatedHarvest.yieldQty));
      setEstUnit(estimatedHarvest.yieldUnit);
      setEstRevenue(String(estimatedHarvest.estimatedRevenue));
      setEstNotes(estimatedHarvest.notes || '');
    } else {
      setEstQty('');
      setEstUnit('Quintals');
      setEstRevenue('');
      setEstNotes('');
    }

    if (actualHarvest) {
      setActQty(String(actualHarvest.yieldQty));
      setActUnit(actualHarvest.yieldUnit);
      setActRevenue(String(actualHarvest.actualRevenue));
      setActDate(actualHarvest.saleDate || getTodayISO());
      setActNotes(actualHarvest.buyerNotes || '');
    } else {
      setActQty('');
      setActUnit(estimatedHarvest?.yieldUnit || 'Quintals');
      setActRevenue('');
      setActDate(getTodayISO());
      setActNotes('');
    }

    setEstMessage('');
    setEstError('');
    setActMessage('');
    setActError('');
  }, [activeSummary?.cycle.id]);

  if (!activeSummary) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {t.harvestTitle}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.harvestSubtitle}</p>
        </div>

        <section className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            {t.noCyclesYetTitle}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">{t.noCyclesYetDesc}</p>
          <button
            type="button"
            onClick={onOpenNewCycle}
            className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{t.newCropCycle}</span>
          </button>
        </section>
      </div>
    );
  }

  const { cycle } = activeSummary;
  const cur = cycle.currency;

  const handleSaveEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    setEstError('');
    setEstMessage('');

    const qty = Number(estQty);
    const rev = Number(estRevenue);

    if (!Number.isFinite(qty) || qty < 0) {
      setEstError(t.errEstYield);
      return;
    }
    if (!Number.isFinite(rev) || rev < 0) {
      setEstError(t.errEstRev);
      return;
    }

    onSaveEstimate(cycle.id, {
      yieldQty: Number(qty.toFixed(2)),
      yieldUnit: estUnit,
      estimatedRevenue: Number(rev.toFixed(2)),
      notes: estNotes.trim(),
      updatedAt: new Date().toISOString(),
    });
    setEstMessage(t.msgEstimateSaved);
  };

  const handleClearEstimate = () => {
    onSaveEstimate(cycle.id, null);
    setEstQty('');
    setEstRevenue('');
    setEstNotes('');
    setEstError('');
    setEstMessage(t.msgEstimateCleared);
  };

  const handleSaveActual = (e: React.FormEvent) => {
    e.preventDefault();
    setActError('');
    setActMessage('');

    const qty = Number(actQty);
    const rev = Number(actRevenue);

    if (!Number.isFinite(qty) || qty < 0) {
      setActError(t.errActYield);
      return;
    }
    if (!Number.isFinite(rev) || rev < 0) {
      setActError(t.errActRev);
      return;
    }

    onSaveActual(cycle.id, {
      yieldQty: Number(qty.toFixed(2)),
      yieldUnit: actUnit,
      actualRevenue: Number(rev.toFixed(2)),
      saleDate: actDate,
      buyerNotes: actNotes.trim(),
      updatedAt: new Date().toISOString(),
    });
    setActMessage(t.msgActualSaved);
  };

  const handleClearActual = () => {
    onSaveActual(cycle.id, null);
    setActQty('');
    setActRevenue('');
    setActNotes('');
    setActError('');
    setActMessage(t.msgActualCleared);
  };

  const revenueVariance =
    activeSummary.actualRevenue !== null &&
    activeSummary.estimatedRevenue !== null
      ? activeSummary.actualRevenue - activeSummary.estimatedRevenue
      : null;

  const activeShortUnit = activeSummary.breakEvenYieldUnit
    ? t.shortUnits[activeSummary.breakEvenYieldUnit]
    : t.shortUnits.Quintals;

  return (
    <div className="space-y-8">
      {/* Header & Selector */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {t.harvestTitle}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.harvestSubtitle}</p>
        </div>

        <div className="w-full md:w-80">
          <label
            htmlFor="harvest-cycle-select"
            className="block text-xs font-medium text-slate-600 mb-1"
          >
            {t.selectCycleLabel}
          </label>
          <select
            id="harvest-cycle-select"
            value={cycle.id}
            onChange={(e) => onSelectCycleId(e.target.value)}
            className="w-full min-h-[42px] px-3 py-2 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
          >
            {summaries.map((s) => (
              <option key={s.cycle.id} value={s.cycle.id}>
                {s.cycle.cropName} — {s.cycle.season} (
                {s.status === 'Completed' ? t.stageCompleted : t.stageOngoing})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Selected Cycle Context Strip */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <div className="text-xs text-slate-500">{t.selectedCycleLabel}</div>
          <div className="mt-1 text-sm font-semibold text-slate-900">
            {cycle.cropName}
          </div>
          <div className="text-xs text-slate-500">
            {cycle.season} · {formatNumber(cycle.plotSizeAcres)} {t.acresUnit}
          </div>
        </div>

        <div>
          <div className="text-xs text-slate-500">{t.loggedExpensesLabel}</div>
          <div className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums">
            {formatCurrency(activeSummary.totalExpense, cur)}
          </div>
          <div className="text-xs text-slate-500 tabular-nums">
            {activeSummary.expenses.length} {t.entriesLabel}
          </div>
        </div>

        <div>
          <div className="text-xs text-slate-500">{t.estNetLabel}</div>
          <div
            className={`mt-1 font-mono text-base font-semibold tabular-nums ${
              activeSummary.estimatedNetProfit === null
                ? 'text-slate-400'
                : activeSummary.estimatedNetProfit >= 0
                  ? 'text-emerald-700'
                  : 'text-red-700'
            }`}
          >
            {activeSummary.estimatedNetProfit !== null
              ? formatSignedCurrency(activeSummary.estimatedNetProfit, cur)
              : t.notEstimated}
          </div>
          <div className="text-xs text-slate-500">{t.estMinusExp}</div>
        </div>

        <div>
          <div className="text-xs text-slate-500">{t.actNetLabel}</div>
          <div
            className={`mt-1 font-mono text-base font-semibold tabular-nums ${
              activeSummary.actualNetProfit === null
                ? 'text-slate-400'
                : activeSummary.actualNetProfit >= 0
                  ? 'text-emerald-700'
                  : 'text-red-700'
            }`}
          >
            {activeSummary.actualNetProfit !== null
              ? formatSignedCurrency(activeSummary.actualNetProfit, cur)
              : t.pendingHarvest}
          </div>
          <div className="text-xs text-slate-500">
            {revenueVariance !== null
              ? `${t.salesVsEst}: ${formatSignedCurrency(revenueVariance, cur)}`
              : t.actMinusExp}
          </div>
        </div>
      </section>

      {/* Break-Even Calculator Summary */}
      <section className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              {t.breakEvenCalcTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {activeSummary.breakEvenBasis === 'Actual'
                ? t.beBasisActualDesc
                : activeSummary.breakEvenBasis === 'Estimated'
                  ? t.beBasisEstDesc
                  : t.beBasisNoneDesc}
            </p>
          </div>
          <span
            className={`text-xs font-semibold whitespace-nowrap ${
              activeSummary.breakEvenStatus === 'Above Break-Even' ||
              activeSummary.breakEvenStatus === 'On Track (Est.)'
                ? 'text-emerald-700'
                : activeSummary.breakEvenStatus === 'Pending'
                  ? 'text-slate-500'
                  : 'text-red-700'
            }`}
          >
            {t.breakEvenStatuses[activeSummary.breakEvenStatus]}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <div className="text-xs text-slate-500">{t.beYieldNeeded}</div>
            <div className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
              {activeSummary.breakEvenYieldQty !== null &&
              activeSummary.breakEvenYieldUnit
                ? `${formatNumber(activeSummary.breakEvenYieldQty, 1)} ${
                    t.units[activeSummary.breakEvenYieldUnit]
                  }`
                : '—'}
            </div>
            <div className="mt-1 text-xs text-slate-500 tabular-nums">
              {activeSummary.impliedSellingPricePerUnit !== null
                ? `${formatCurrency(
                    Math.round(activeSummary.impliedSellingPricePerUnit),
                    cur
                  )}/${activeShortUnit} (${
                    activeSummary.breakEvenBasis === 'Actual'
                      ? t.beAtActualPrice
                      : t.beAtExpectedPrice
                  })`
                : t.beNeedsRev}
            </div>
          </div>

          <div>
            <div className="text-xs text-slate-500">
              {t.bePricePer} {activeShortUnit}
            </div>
            <div className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
              {activeSummary.breakEvenPricePerUnit !== null
                ? `${formatCurrency(
                    Math.round(activeSummary.breakEvenPricePerUnit),
                    cur
                  )}/${activeShortUnit}`
                : '—'}
            </div>
            <div className="mt-1 text-xs text-slate-500 tabular-nums">
              {t.colTotalExpense} ÷{' '}
              {activeSummary.breakEvenBasis === 'Actual' &&
              activeSummary.actualYieldUnit
                ? `${formatNumber(activeSummary.actualYieldQty ?? 0)} ${
                    t.units[activeSummary.actualYieldUnit]
                  }`
                : activeSummary.breakEvenBasis === 'Estimated' &&
                    activeSummary.estimatedYieldUnit
                  ? `${formatNumber(activeSummary.estimatedYieldQty ?? 0)} ${
                      t.units[activeSummary.estimatedYieldUnit]
                    }`
                  : '—'}
            </div>
          </div>

          <div>
            <div className="text-xs text-slate-500">{t.beYieldCushion}</div>
            <div className="mt-1 font-mono text-xl font-semibold tabular-nums">
              {activeSummary.breakEvenYieldQty !== null ? (
                (() => {
                  const activeYield =
                    activeSummary.breakEvenBasis === 'Actual'
                      ? activeSummary.actualYieldQty ?? 0
                      : activeSummary.estimatedYieldQty ?? 0;
                  const diff = activeYield - activeSummary.breakEvenYieldQty;
                  return (
                    <span
                      className={
                        diff >= 0 ? 'text-emerald-700' : 'text-red-700'
                      }
                    >
                      {diff >= 0 ? '+' : ''}
                      {formatNumber(diff, 1)} {activeShortUnit}
                    </span>
                  );
                })()
              ) : (
                <span className="text-slate-400">—</span>
              )}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {activeSummary.breakEvenBasis === 'Actual'
                ? t.beActMinusBe
                : activeSummary.breakEvenBasis === 'Estimated'
                  ? t.beEstMinusBe
                  : t.bePendingYield}
            </div>
          </div>
        </div>
      </section>

      {/* Two Strictly Separated Panels: Estimated vs Actual */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <section className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                {t.estFormTitle}
              </h2>
              <p className="text-xs text-amber-700 mt-0.5 font-medium">
                {t.estFormSub}
              </p>
            </div>
            {activeSummary.hasEstimate && (
              <button
                type="button"
                onClick={handleClearEstimate}
                className="text-xs font-medium text-slate-500 hover:text-red-700 cursor-pointer whitespace-nowrap"
              >
                {t.clearEstimate}
              </button>
            )}
          </div>

          <form onSubmit={handleSaveEstimate} className="mt-5 space-y-4">
            {estError && (
              <div
                role="alert"
                className="p-3 text-xs font-medium text-red-800 bg-red-50 border border-red-200 rounded-lg"
              >
                {estError}
              </div>
            )}
            {estMessage && (
              <div
                role="status"
                className="p-3 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg"
              >
                {estMessage}
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="est-qty"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  {t.expectedYieldField}
                </label>
                <input
                  id="est-qty"
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={estQty}
                  onChange={(e) => setEstQty(e.target.value)}
                  placeholder="e.g., 50"
                  className="w-full min-h-[42px] px-3 py-2 text-sm font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label
                  htmlFor="est-unit"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  {t.unitField}
                </label>
                <select
                  id="est-unit"
                  value={estUnit}
                  onChange={(e) => setEstUnit(e.target.value as YieldUnit)}
                  className="w-full min-h-[42px] px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
                >
                  {YIELD_UNITS.map((u) => (
                    <option key={u} value={u}>
                      {t.units[u]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="est-revenue"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                {t.estRevenueField} ({cur})
              </label>
              <input
                id="est-revenue"
                type="number"
                step="0.01"
                min="0"
                required
                value={estRevenue}
                onChange={(e) => setEstRevenue(e.target.value)}
                placeholder="e.g., 115000"
                className="w-full min-h-[42px] px-3 py-2 text-sm font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            <div>
              <label
                htmlFor="est-notes"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                {t.forecastNotesField}
              </label>
              <textarea
                id="est-notes"
                rows={2}
                value={estNotes}
                onChange={(e) => setEstNotes(e.target.value)}
                placeholder={t.forecastNotesPlaceholder}
                className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg cursor-pointer"
            >
              {t.saveEstimateBtn}
            </button>
          </form>
        </section>

        <section className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                {t.actFormTitle}
              </h2>
              <p className="text-xs text-emerald-700 mt-0.5 font-medium">
                {activeSummary.hasActual
                  ? t.actFormSubCompleted
                  : t.actFormSubOngoing}
              </p>
            </div>
            {activeSummary.hasActual && (
              <button
                type="button"
                onClick={handleClearActual}
                className="text-xs font-medium text-slate-500 hover:text-red-700 cursor-pointer whitespace-nowrap"
              >
                {t.markOngoingBtn}
              </button>
            )}
          </div>

          <form onSubmit={handleSaveActual} className="mt-5 space-y-4">
            {actError && (
              <div
                role="alert"
                className="p-3 text-xs font-medium text-red-800 bg-red-50 border border-red-200 rounded-lg"
              >
                {actError}
              </div>
            )}
            {actMessage && (
              <div
                role="status"
                className="p-3 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg"
              >
                {actMessage}
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="act-qty"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  {t.actualYieldField}
                </label>
                <input
                  id="act-qty"
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={actQty}
                  onChange={(e) => setActQty(e.target.value)}
                  placeholder="e.g., 54"
                  className="w-full min-h-[42px] px-3 py-2 text-sm font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label
                  htmlFor="act-unit"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  {t.unitField}
                </label>
                <select
                  id="act-unit"
                  value={actUnit}
                  onChange={(e) => setActUnit(e.target.value as YieldUnit)}
                  className="w-full min-h-[42px] px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
                >
                  {YIELD_UNITS.map((u) => (
                    <option key={u} value={u}>
                      {t.units[u]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="act-revenue"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  {t.actualRevenueField} ({cur})
                </label>
                <input
                  id="act-revenue"
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={actRevenue}
                  onChange={(e) => setActRevenue(e.target.value)}
                  placeholder="e.g., 126000"
                  className="w-full min-h-[42px] px-3 py-2 text-sm font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label
                  htmlFor="act-date"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  {t.saleDateField}
                </label>
                <input
                  id="act-date"
                  type="date"
                  value={actDate}
                  onChange={(e) => setActDate(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 text-sm tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="act-notes"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                {t.buyerNotesField}
              </label>
              <textarea
                id="act-notes"
                rows={2}
                value={actNotes}
                onChange={(e) => setActNotes(e.target.value)}
                placeholder={t.buyerNotesPlaceholder}
                className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg cursor-pointer"
            >
              {t.saveActualBtn}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
