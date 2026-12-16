import { HelpCircle, Plus } from 'lucide-react';
import { LANGUAGE_OPTIONS, Language, Translations } from '../i18n/translations';
import { NavSection } from '../types/ledger';

interface TopBarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  onOpenNewCycle: () => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onOpenHelp: () => void;
  t: Translations;
}

export function TopBar({
  activeSection,
  onSelectSection,
  onOpenNewCycle,
  language,
  onChangeLanguage,
  onOpenHelp,
  t,
}: TopBarProps) {
  const navItems: { id: NavSection; label: string; mobileLabel: string }[] = [
    { id: 'dashboard', label: t.navDashboard, mobileLabel: t.mobileDashboard },
    { id: 'expenses', label: t.navAddExpense, mobileLabel: t.mobileExpenses },
    { id: 'harvest', label: t.navHarvestSales, mobileLabel: t.mobileHarvest },
    { id: 'comparison', label: t.navComparison, mobileLabel: t.mobileCompare },
    { id: 'report', label: t.navReport, mobileLabel: t.mobileReport },
  ];

  return (
    <header className="no-print bg-white border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="min-h-16 py-2.5 xl:py-0 xl:h-16 flex flex-wrap xl:flex-nowrap items-center justify-between gap-x-4 gap-y-2.5">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => onSelectSection('dashboard')}
            className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded cursor-pointer"
          >
            CropLedger
          </button>

          {/* Zone 2: 5 concise single-line nav links on desktop */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-5"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded cursor-pointer ${
                    isActive
                      ? 'text-emerald-800'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-emerald-700"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher, Help / సహాయం, and Primary CTA */}
          <div className="flex items-center gap-2 shrink-0 ml-auto xl:ml-0">
            <select
              aria-label={t.languageLabel}
              value={language}
              onChange={(e) => onChangeLanguage(e.target.value as Language)}
              className="min-h-[38px] px-2.5 py-1.5 text-xs sm:text-sm font-medium text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 cursor-pointer shrink-0"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.icon} {opt.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={onOpenHelp}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 cursor-pointer"
            >
              <HelpCircle
                className="w-4 h-4 text-emerald-700 shrink-0"
                aria-hidden="true"
              />
              <span>{t.helpButton}</span>
            </button>

            <button
              type="button"
              onClick={onOpenNewCycle}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 cursor-pointer"
            >
              <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{t.newCropCycle}</span>
              <span className="sm:hidden">{t.newCropCycleShort}</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet navigation row */}
        <nav
          aria-label="Mobile navigation"
          className="flex xl:hidden items-center justify-between border-t border-slate-100 -mx-4 px-2 overflow-x-auto"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex-1 min-w-fit min-h-[44px] px-2.5 py-2.5 text-xs font-medium text-center whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-emerald-700 text-emerald-800'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.mobileLabel}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
