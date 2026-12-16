import React, { useEffect, useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { EXPENSE_CATEGORIES } from '../data/sampleData';
import { Translations } from '../i18n/translations';
import { CropCycle, Expense, ExpenseCategory } from '../types/ledger';
import { formatCurrency, formatDate, getTodayISO } from '../utils/format';

interface ExpensesViewProps {
  cycles: CropCycle[];
  expenses: Expense[];
  selectedCycleId: string;
  onSelectCycleId: (cycleId: string) => void;
  onAddExpense: (data: {
    cycleId: string;
    date: string;
    category: ExpenseCategory;
    amount: number;
    notes: string;
  }) => void;
  onUpdateExpense: (expense: Expense) => void;
  onDeleteExpense: (expenseId: string) => void;
  onOpenNewCycle: () => void;
  t: Translations;
}

export function ExpensesView({
  cycles,
  expenses,
  selectedCycleId,
  onSelectCycleId,
  onAddExpense,
  onUpdateExpense,
  onDeleteExpense,
  onOpenNewCycle,
  t,
}: ExpensesViewProps) {
  const defaultCycleId =
    cycles.find((c) => c.id === selectedCycleId)?.id || cycles[0]?.id || '';

  const [formCycleId, setFormCycleId] = useState(defaultCycleId);
  const [date, setDate] = useState(getTodayISO());
  const [category, setCategory] = useState<ExpenseCategory>('Seeds');
  const [amount, setAmount] = useState('');
  const [notes, setNotes] = useState('');
  const [editingExpenseId, setEditingExpenseId] = useState<string | null>(null);
  const [formError, setFormError] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

  const [filterCycleId, setFilterCycleId] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (selectedCycleId && cycles.some((c) => c.id === selectedCycleId)) {
      setFormCycleId(selectedCycleId);
    } else if (cycles[0]) {
      setFormCycleId(cycles[0].id);
    } else {
      setFormCycleId('');
    }
  }, [selectedCycleId, cycles]);

  const cycleMap = useMemo(() => {
    const map = new Map<string, CropCycle>();
    for (const c of cycles) {
      map.set(c.id, c);
    }
    return map;
  }, [cycles]);

  const activeFormCycle = cycleMap.get(formCycleId);
  const formCurrency = activeFormCycle?.currency || '₹';

  const filteredExpenses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return expenses
      .filter((exp) => {
        if (filterCycleId !== 'all' && exp.cycleId !== filterCycleId) {
          return false;
        }
        if (filterCategory !== 'all' && exp.category !== filterCategory) {
          return false;
        }
        if (q) {
          const cycle = cycleMap.get(exp.cycleId);
          const hay = `${exp.notes} ${exp.category} ${t.categories[exp.category]} ${
            cycle?.cropName || ''
          } ${cycle?.season || ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [expenses, filterCycleId, filterCategory, searchQuery, cycleMap, t]);

  const filteredTotalsByCurrency = useMemo(() => {
    const totals = new Map<string, number>();
    for (const exp of filteredExpenses) {
      const cur = cycleMap.get(exp.cycleId)?.currency || '₹';
      totals.set(cur, (totals.get(cur) || 0) + exp.amount);
    }
    return Array.from(totals.entries());
  }, [filteredExpenses, cycleMap]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSavedNotice('');

    if (!formCycleId) {
      setFormError(t.errSelectCycle);
      return;
    }
    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setFormError(t.errAmountPositive);
      return;
    }
    if (!date) {
      setFormError(t.errSelectDate);
      return;
    }

    if (editingExpenseId) {
      const existing = expenses.find((ex) => ex.id === editingExpenseId);
      if (existing) {
        onUpdateExpense({
          ...existing,
          cycleId: formCycleId,
          date,
          category,
          amount: Number(parsedAmount.toFixed(2)),
          notes: notes.trim(),
        });
        setSavedNotice(t.msgExpenseUpdated);
      }
      setEditingExpenseId(null);
    } else {
      onAddExpense({
        cycleId: formCycleId,
        date,
        category,
        amount: Number(parsedAmount.toFixed(2)),
        notes: notes.trim(),
      });
      setSavedNotice(t.msgExpenseSaved);
    }

    onSelectCycleId(formCycleId);
    setAmount('');
    setNotes('');
  };

  const handleStartEdit = (exp: Expense) => {
    setEditingExpenseId(exp.id);
    setFormCycleId(exp.cycleId);
    setDate(exp.date);
    setCategory(exp.category);
    setAmount(String(exp.amount));
    setNotes(exp.notes);
    setFormError('');
    setSavedNotice('');
  };

  const handleCancelEdit = () => {
    setEditingExpenseId(null);
    setAmount('');
    setNotes('');
    setDate(getTodayISO());
    setFormError('');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {t.expensesTitle}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.expensesSubtitle}</p>
        </div>

        <button
          type="button"
          onClick={onOpenNewCycle}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg self-start sm:self-auto whitespace-nowrap cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.addCropCycleBtn}</span>
        </button>
      </div>

      {cycles.length === 0 ? (
        <section className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            {t.createCycleFirstTitle}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
            {t.createCycleFirstDesc}
          </p>
          <button
            type="button"
            onClick={onOpenNewCycle}
            className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{t.newCropCycle}</span>
          </button>
        </section>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Add / Edit Expense Form */}
          <section className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200">
              <h2 className="font-display text-base font-semibold text-slate-900">
                {editingExpenseId ? t.editExpenseTitle : t.addExpenseTitle}
              </h2>
              {editingExpenseId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.cancel}</span>
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {formError && (
                <div
                  role="alert"
                  className="p-3 text-xs font-medium text-red-800 bg-red-50 border border-red-200 rounded-lg"
                >
                  {formError}
                </div>
              )}

              {savedNotice && (
                <div
                  role="status"
                  className="p-3 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg"
                >
                  {savedNotice}
                </div>
              )}

              <div>
                <label
                  htmlFor="exp-cycle"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  {t.cropSeasonField}
                </label>
                <select
                  id="exp-cycle"
                  value={formCycleId}
                  onChange={(e) => {
                    setFormCycleId(e.target.value);
                    onSelectCycleId(e.target.value);
                  }}
                  className="w-full min-h-[42px] px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                >
                  {cycles.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.cropName} — {c.season} ({c.plotSizeAcres}{' '}
                      {t.acresUnit})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                <div>
                  <label
                    htmlFor="exp-date"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    {t.dateField}
                  </label>
                  <input
                    id="exp-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 text-sm text-slate-900 tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="exp-category"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    {t.categoryField}
                  </label>
                  <select
                    id="exp-category"
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as ExpenseCategory)
                    }
                    className="w-full min-h-[42px] px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                  >
                    {EXPENSE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {t.categories[cat]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="exp-amount"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  {t.amountField} ({formCurrency})
                </label>
                <input
                  id="exp-amount"
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder={t.amountPlaceholder}
                  className="w-full min-h-[42px] px-3 py-2 text-sm font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                />
              </div>

              <div>
                <label
                  htmlFor="exp-notes"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  {t.notesField}
                </label>
                <textarea
                  id="exp-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.notesPlaceholder}
                  className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg cursor-pointer"
              >
                {editingExpenseId ? t.saveChanges : t.addExpenseSubmit}
              </button>
            </form>
          </section>

          {/* Expense Ledger Table */}
          <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-5 border-b border-slate-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    {t.expenseLedgerTitle}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    {t.showingEntries(filteredExpenses.length)}
                    {filteredTotalsByCurrency.length > 0 && (
                      <>
                        {` · ${t.totalLabel}: `}
                        <span className="font-mono font-medium text-slate-800">
                          {filteredTotalsByCurrency
                            .map(([cur, total]) => formatCurrency(total, cur))
                            .join(' / ')}
                        </span>
                      </>
                    )}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchExpensesPlaceholder}
                    aria-label={t.searchExpensesPlaceholder}
                    className="w-full min-h-[40px] pl-9 pr-3 py-1.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>

                <select
                  value={filterCycleId}
                  onChange={(e) => setFilterCycleId(e.target.value)}
                  aria-label={t.allCropSeasons}
                  className="w-full min-h-[40px] px-3 py-1.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700"
                >
                  <option value="all">{t.allCropSeasons}</option>
                  {cycles.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.cropName} — {c.season}
                    </option>
                  ))}
                </select>

                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  aria-label={t.allCategories}
                  className="w-full min-h-[40px] px-3 py-1.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700"
                >
                  <option value="all">{t.allCategories}</option>
                  {EXPENSE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {t.categories[cat]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filteredExpenses.length === 0 ? (
              <div className="py-12 px-6 text-center text-sm text-slate-500">
                {t.noMatchingExpenses}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600">
                      <th className="py-3 px-4 whitespace-nowrap">{t.colDate}</th>
                      <th className="py-3 px-4 whitespace-nowrap">
                        {t.colCropSeason}
                      </th>
                      <th className="py-3 px-4 whitespace-nowrap">
                        {t.colCategory}
                      </th>
                      <th className="py-3 px-4">{t.colNotes}</th>
                      <th className="py-3 px-4 text-right whitespace-nowrap">
                        {t.colAmount}
                      </th>
                      <th className="py-3 px-4 text-right whitespace-nowrap">
                        {t.colActions}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {filteredExpenses.map((exp) => {
                      const cycle = cycleMap.get(exp.cycleId);
                      const cur = cycle?.currency || '₹';
                      return (
                        <tr
                          key={exp.id}
                          className="hover:bg-slate-50/80 transition-colors"
                        >
                          <td className="py-3 px-4 whitespace-nowrap text-xs text-slate-600 tabular-nums">
                            {formatDate(exp.date)}
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <div className="font-medium text-slate-900">
                              {cycle?.cropName || 'Unknown'}
                            </div>
                            <div className="text-xs text-slate-500">
                              {cycle?.season || ''}
                            </div>
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap text-xs font-medium text-slate-700">
                            {t.categories[exp.category]}
                          </td>
                          <td className="py-3 px-4 text-slate-600 max-w-xs">
                            <span className="line-clamp-2">
                              {exp.notes || '—'}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right font-mono tabular-nums font-medium text-slate-900 whitespace-nowrap">
                            {formatCurrency(exp.amount, cur)}
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleStartEdit(exp)}
                                aria-label={t.editExpenseTitle}
                                className="p-2 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  if (editingExpenseId === exp.id) {
                                    handleCancelEdit();
                                  }
                                  onDeleteExpense(exp.id);
                                }}
                                aria-label={t.deleteCycle}
                                className="p-2 text-slate-400 hover:text-red-700 rounded-lg cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
