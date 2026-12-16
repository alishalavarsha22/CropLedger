import { Translations } from '../i18n/translations';
import { NavSection } from '../types/ledger';

interface FooterProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  t: Translations;
}

const TEAM_MEMBERS = [
  'G. Sanjana',
  'A. Varsha',
  'G. Veena Sri',
  'E. Srujitha',
];

export function Footer({ activeSection, onSelectSection, t }: FooterProps) {
  const navLinks: { id: NavSection; label: string }[] = [
    { id: 'dashboard', label: t.navDashboard },
    { id: 'expenses', label: t.navAddExpense },
    { id: 'harvest', label: t.navHarvestSales },
    { id: 'comparison', label: t.navComparison },
    { id: 'report', label: t.navReport },
  ];

  const handleNavigate = (section: NavSection) => {
    onSelectSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print bg-[#0b0f17] text-slate-200 border-t border-slate-800">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-8 pb-24 sm:pb-20">
        {/* Top Center: App Title & Tagline */}
        <div className="pb-6 border-b border-slate-800 text-center">
          <div className="font-display text-base sm:text-lg font-semibold tracking-tight text-white">
            {t.footerTitleTagline}
          </div>
          <p className="mt-1.5 text-xs text-slate-400">{t.footerSavedNote}</p>
        </div>

        {/* Bottom Row: Left Team Details & Right Navigation Links */}
        <div className="pt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
          {/* Left Side: Team Details */}
          <div>
            <div className="text-xs font-semibold text-slate-400">
              {t.footerDevelopedBy}
            </div>
            <ul className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate-200">
              {TEAM_MEMBERS.map((member, index) => (
                <li key={member} className="inline-flex items-center gap-3">
                  <span className="font-medium text-white">{member}</span>
                  {index < TEAM_MEMBERS.length - 1 && (
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Side: Navigation Links */}
          <nav
            aria-label={t.footerQuickNavHeading}
            className="md:text-right"
          >
            <div className="text-xs font-semibold text-slate-400 mb-2">
              {t.footerQuickNavHeading}
            </div>
            <ul className="flex flex-wrap md:justify-end items-center gap-x-5 gap-y-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => handleNavigate(link.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded cursor-pointer ${
                        isActive
                          ? 'text-emerald-400 underline underline-offset-4'
                          : 'text-slate-300 hover:text-white hover:underline underline-offset-4'
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
