import { useEffect, useMemo, useState } from 'react';
import { ComparisonView } from './components/ComparisonView';
import { CycleModal } from './components/CycleModal';
import { DashboardView } from './components/DashboardView';
import { ExpensesView } from './components/ExpensesView';
import { FinancialReportView } from './components/FinancialReportView';
import { Footer } from './components/Footer';
import { HarvestSalesView } from './components/HarvestSalesView';
import { HelpModal } from './components/HelpModal';
import { TopBar } from './components/TopBar';
import { VoiceAssistant } from './components/VoiceAssistant';
import {
  Language,
  TRANSLATIONS,
  loadSavedLanguage,
  saveLanguage,
} from './i18n/translations';
import {
  ActualHarvest,
  CropCycle,
  EstimatedHarvest,
  Expense,
  ExpenseCategory,
  LedgerState,
  NavSection,
} from './types/ledger';
import {
  computeCycleSummary,
  computeDashboardMetrics,
} from './utils/calculations';
import {
  loadLedgerState,
  resetLedgerState,
  saveLedgerState,
} from './utils/storage';

function generateId(prefix: string): string {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [ledger, setLedger] = useState<LedgerState>(() => loadLedgerState());
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [selectedCycleId, setSelectedCycleId] = useState<string>(
    () => ledger.cycles[0]?.id || ''
  );
  const [selectedCurrency, setSelectedCurrency] = useState<string>('₹');
  const [language, setLanguage] = useState<Language>(() => loadSavedLanguage());

  const [isCycleModalOpen, setIsCycleModalOpen] = useState(false);
  const [editingCycleId, setEditingCycleId] = useState<string | null>(null);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    saveLedgerState(ledger);
  }, [ledger]);

  useEffect(() => {
    saveLanguage(language);
  }, [language]);

  const currencies = useMemo(() => {
    const set = new Set<string>();
    for (const c of ledger.cycles) {
      set.add(c.currency);
    }
    return set.size > 0 ? Array.from(set) : ['₹'];
  }, [ledger.cycles]);

  const activeCurrency = currencies.includes(selectedCurrency)
    ? selectedCurrency
    : currencies[0];

  const summaries = useMemo(() => {
    return ledger.cycles
      .map((cycle) => computeCycleSummary(cycle, ledger.expenses))
      .sort((a, b) => b.cycle.createdAt.localeCompare(a.cycle.createdAt));
  }, [ledger.cycles, ledger.expenses]);

  const dashboardMetrics = useMemo(
    () => computeDashboardMetrics(summaries, activeCurrency),
    [summaries, activeCurrency]
  );

  const recentExpenses = useMemo(() => {
    const cycleMap = new Map<string, CropCycle>();
    for (const c of ledger.cycles) {
      cycleMap.set(c.id, c);
    }
    return [...ledger.expenses]
      .sort((a, b) => b.date.localeCompare(a.date))
      .map((expense) => {
        const cycle = cycleMap.get(expense.cycleId);
        return {
          expense,
          cropName: cycle?.cropName || 'Unknown Crop',
          season: cycle?.season || '',
          currency: cycle?.currency || '₹',
        };
      });
  }, [ledger.cycles, ledger.expenses]);

  const editingCycle = useMemo(
    () => ledger.cycles.find((c) => c.id === editingCycleId) || null,
    [ledger.cycles, editingCycleId]
  );

  const handleOpenNewCycle = () => {
    setEditingCycleId(null);
    setIsCycleModalOpen(true);
  };

  const handleEditCycle = (cycleId: string) => {
    setEditingCycleId(cycleId);
    setIsCycleModalOpen(true);
  };

  const handleSaveCycle = (data: {
    id?: string;
    cropName: string;
    season: string;
    plotSizeAcres: number;
    currency: string;
  }) => {
    if (data.id) {
      setLedger((prev) => ({
        ...prev,
        cycles: prev.cycles.map((c) =>
          c.id === data.id
            ? {
                ...c,
                cropName: data.cropName,
                season: data.season,
                plotSizeAcres: data.plotSizeAcres,
                currency: data.currency,
              }
            : c
        ),
      }));
      setSelectedCurrency(data.currency);
    } else {
      const newCycle: CropCycle = {
        id: generateId('cycle'),
        cropName: data.cropName,
        season: data.season,
        plotSizeAcres: data.plotSizeAcres,
        currency: data.currency,
        estimatedHarvest: null,
        actualHarvest: null,
        createdAt: new Date().toISOString(),
      };
      setLedger((prev) => ({
        ...prev,
        cycles: [newCycle, ...prev.cycles],
      }));
      setSelectedCycleId(newCycle.id);
      setSelectedCurrency(data.currency);
    }
  };

  const handleDeleteCycle = (cycleId: string) => {
    setLedger((prev) => {
      const nextCycles = prev.cycles.filter((c) => c.id !== cycleId);
      const nextExpenses = prev.expenses.filter((e) => e.cycleId !== cycleId);
      if (selectedCycleId === cycleId) {
        setSelectedCycleId(nextCycles[0]?.id || '');
      }
      return {
        cycles: nextCycles,
        expenses: nextExpenses,
      };
    });
  };

  const handleAddExpense = (data: {
    cycleId: string;
    date: string;
    category: ExpenseCategory;
    amount: number;
    notes: string;
  }) => {
    const newExpense: Expense = {
      id: generateId('exp'),
      cycleId: data.cycleId,
      date: data.date,
      category: data.category,
      amount: data.amount,
      notes: data.notes,
      createdAt: new Date().toISOString(),
    };
    setLedger((prev) => ({
      ...prev,
      expenses: [newExpense, ...prev.expenses],
    }));
  };

  const handleUpdateExpense = (updated: Expense) => {
    setLedger((prev) => ({
      ...prev,
      expenses: prev.expenses.map((e) => (e.id === updated.id ? updated : e)),
    }));
  };

  const handleDeleteExpense = (expenseId: string) => {
    setLedger((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== expenseId),
    }));
  };

  const handleSaveEstimate = (
    cycleId: string,
    estimate: EstimatedHarvest | null
  ) => {
    setLedger((prev) => ({
      ...prev,
      cycles: prev.cycles.map((c) =>
        c.id === cycleId ? { ...c, estimatedHarvest: estimate } : c
      ),
    }));
  };

  const handleSaveActual = (
    cycleId: string,
    actual: ActualHarvest | null
  ) => {
    setLedger((prev) => ({
      ...prev,
      cycles: prev.cycles.map((c) =>
        c.id === cycleId ? { ...c, actualHarvest: actual } : c
      ),
    }));
  };

  const handleResetSampleData = () => {
    const fresh = resetLedgerState();
    setLedger(fresh);
    setSelectedCycleId(fresh.cycles[0]?.id || '');
    setSelectedCurrency('₹');
  };

  const handleNavigateCycle = (cycleId: string, section: NavSection) => {
    setSelectedCycleId(cycleId);
    setActiveSection(section);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onOpenNewCycle={handleOpenNewCycle}
        language={language}
        onChangeLanguage={setLanguage}
        onOpenHelp={() => setIsHelpModalOpen(true)}
        t={t}
      />

      <main className="print-container flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
        {activeSection === 'dashboard' && (
          <DashboardView
            summaries={summaries}
            recentExpenses={recentExpenses}
            currencies={currencies}
            selectedCurrency={activeCurrency}
            onSelectCurrency={setSelectedCurrency}
            metrics={dashboardMetrics}
            onNavigate={setActiveSection}
            onNavigateCycle={handleNavigateCycle}
            onEditCycle={handleEditCycle}
            onOpenNewCycle={handleOpenNewCycle}
            onResetSampleData={handleResetSampleData}
            t={t}
          />
        )}

        {activeSection === 'expenses' && (
          <ExpensesView
            cycles={ledger.cycles}
            expenses={ledger.expenses}
            selectedCycleId={selectedCycleId}
            onSelectCycleId={setSelectedCycleId}
            onAddExpense={handleAddExpense}
            onUpdateExpense={handleUpdateExpense}
            onDeleteExpense={handleDeleteExpense}
            onOpenNewCycle={handleOpenNewCycle}
            t={t}
          />
        )}

        {activeSection === 'harvest' && (
          <HarvestSalesView
            summaries={summaries}
            selectedCycleId={selectedCycleId}
            onSelectCycleId={setSelectedCycleId}
            onSaveEstimate={handleSaveEstimate}
            onSaveActual={handleSaveActual}
            onOpenNewCycle={handleOpenNewCycle}
            t={t}
          />
        )}

        {activeSection === 'comparison' && (
          <ComparisonView
            summaries={summaries}
            onEditCycle={handleEditCycle}
            onNavigateCycle={handleNavigateCycle}
            onOpenNewCycle={handleOpenNewCycle}
            t={t}
          />
        )}

        {activeSection === 'report' && (
          <FinancialReportView
            summaries={summaries}
            currencies={currencies}
            selectedCurrency={activeCurrency}
            onSelectCurrency={setSelectedCurrency}
            t={t}
          />
        )}
      </main>

      <Footer
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        t={t}
      />

      <CycleModal
        isOpen={isCycleModalOpen}
        editingCycle={editingCycle}
        onClose={() => setIsCycleModalOpen(false)}
        onSave={handleSaveCycle}
        onDelete={handleDeleteCycle}
        t={t}
      />

      <HelpModal
        isOpen={isHelpModalOpen}
        onClose={() => setIsHelpModalOpen(false)}
        t={t}
      />

      <VoiceAssistant
        language={language}
        t={t}
        summaries={summaries}
        metrics={dashboardMetrics}
        selectedCycleId={selectedCycleId}
        onAddExpense={handleAddExpense}
      />
    </div>
  );
}
