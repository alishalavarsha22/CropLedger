import { Phone, X } from 'lucide-react';
import { Translations } from '../i18n/translations';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: Translations;
}

export function HelpModal({ isOpen, onClose, t }: HelpModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-modal-title"
    >
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden">
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-slate-200">
          <div>
            <h2
              id="help-modal-title"
              className="font-display text-lg font-semibold text-slate-900"
            >
              {t.helpModalTitle}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {t.helpModalSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* 3-Step Farmer Guide */}
          <div>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
              {t.helpGuideHeading}
            </h3>
            <ol className="space-y-3">
              <li className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="text-sm font-semibold text-slate-900">
                  {t.helpStep1Title}
                </div>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {t.helpStep1Desc}
                </p>
              </li>
              <li className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="text-sm font-semibold text-slate-900">
                  {t.helpStep2Title}
                </div>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {t.helpStep2Desc}
                </p>
              </li>
              <li className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="text-sm font-semibold text-slate-900">
                  {t.helpStep3Title}
                </div>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {t.helpStep3Desc}
                </p>
              </li>
            </ol>
          </div>

          {/* Kisan Call Centre Helpline */}
          <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-emerald-800">
                  {t.helplineHeading}
                </div>
                <div className="text-xs text-slate-700 mt-0.5">
                  {t.helplineName}
                </div>
              </div>
              <a
                href="tel:18001801551"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-mono font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg whitespace-nowrap self-start sm:self-auto tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{t.helplineNumberLabel}</span>
              </a>
            </div>
            <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
              {t.helplineNote}
            </p>
          </div>
        </div>

        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg cursor-pointer"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}
