import React, { useEffect, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import { CURRENCY_OPTIONS, SEASON_SUGGESTIONS } from '../data/sampleData';
import { Translations } from '../i18n/translations';
import { CropCycle } from '../types/ledger';

interface CycleModalProps {
  isOpen: boolean;
  editingCycle: CropCycle | null;
  onClose: () => void;
  onSave: (data: {
    id?: string;
    cropName: string;
    season: string;
    plotSizeAcres: number;
    currency: string;
  }) => void;
  onDelete?: (cycleId: string) => void;
  t: Translations;
}

export function CycleModal({
  isOpen,
  editingCycle,
  onClose,
  onSave,
  onDelete,
  t,
}: CycleModalProps) {
  const [cropName, setCropName] = useState('');
  const [season, setSeason] = useState('Kharif 2026');
  const [plotSize, setPlotSize] = useState('2.0');
  const [currency, setCurrency] = useState('₹');
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (editingCycle) {
      setCropName(editingCycle.cropName);
      setSeason(editingCycle.season);
      setPlotSize(String(editingCycle.plotSizeAcres));
      setCurrency(editingCycle.currency);
    } else {
      setCropName('');
      setSeason('Kharif 2026');
      setPlotSize('2.0');
      setCurrency('₹');
    }
    setError('');
    setConfirmDelete(false);
  }, [isOpen, editingCycle]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedCrop = cropName.trim();
    const trimmedSeason = season.trim();
    const parsedPlot = Number(plotSize);

    if (!trimmedCrop) {
      setError(t.errCropName);
      return;
    }
    if (!trimmedSeason) {
      setError(t.errSeason);
      return;
    }
    if (!Number.isFinite(parsedPlot) || parsedPlot <= 0) {
      setError(t.errPlotSize);
      return;
    }

    onSave({
      id: editingCycle?.id,
      cropName: trimmedCrop,
      season: trimmedSeason,
      plotSizeAcres: Number(parsedPlot.toFixed(2)),
      currency,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cycle-modal-title"
    >
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h2
            id="cycle-modal-title"
            className="font-display text-lg font-semibold text-slate-900"
          >
            {editingCycle ? t.editCycleTitle : t.addCycleTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && (
            <div
              role="alert"
              className="p-3 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="cycle-crop-name"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              {t.cropNameLabel}
            </label>
            <input
              id="cycle-crop-name"
              type="text"
              value={cropName}
              onChange={(e) => setCropName(e.target.value)}
              placeholder={t.cropNamePlaceholder}
              className="w-full min-h-[42px] px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
              autoFocus
            />
          </div>

          <div>
            <label
              htmlFor="cycle-season"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              {t.seasonLabel}
            </label>
            <input
              id="cycle-season"
              type="text"
              value={season}
              onChange={(e) => setSeason(e.target.value)}
              placeholder={t.seasonPlaceholder}
              className="w-full min-h-[42px] px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {SEASON_SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSeason(s)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                    season === s
                      ? 'bg-emerald-50 border-emerald-600 text-emerald-800'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="cycle-plot-size"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                {t.plotSizeLabel}
              </label>
              <input
                id="cycle-plot-size"
                type="number"
                step="0.1"
                min="0.1"
                value={plotSize}
                onChange={(e) => setPlotSize(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 text-sm text-slate-900 tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
              />
            </div>

            <div>
              <label
                htmlFor="cycle-currency"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                {t.currencyLabel}
              </label>
              <select
                id="cycle-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
              >
                {CURRENCY_OPTIONS.map((opt) => (
                  <option key={opt.symbol} value={opt.symbol}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-100">
            {editingCycle && onDelete ? (
              confirmDelete ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onDelete(editingCycle.id);
                      onClose();
                    }}
                    className="px-3 py-2 text-xs font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg whitespace-nowrap cursor-pointer"
                  >
                    {t.confirmDelete}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="px-2.5 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    {t.keep}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-red-700 hover:bg-red-50 rounded-lg whitespace-nowrap cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.deleteCycle}</span>
                </button>
              )
            ) : (
              <span />
            )}

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg whitespace-nowrap cursor-pointer"
              >
                {t.cancel}
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg whitespace-nowrap cursor-pointer"
              >
                {editingCycle ? t.saveChanges : t.createCycle}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
