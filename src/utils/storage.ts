import { createSampleData } from '../data/sampleData';
import { LedgerState } from '../types/ledger';

const STORAGE_KEY = 'cropledger_state_v1';

export function loadLedgerState(): LedgerState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = createSampleData();
      saveLedgerState(initial);
      return initial;
    }
    const parsed = JSON.parse(raw) as Partial<LedgerState>;
    if (!Array.isArray(parsed.cycles) || !Array.isArray(parsed.expenses)) {
      const initial = createSampleData();
      saveLedgerState(initial);
      return initial;
    }
    return {
      cycles: parsed.cycles,
      expenses: parsed.expenses,
    };
  } catch {
    return createSampleData();
  }
}

export function saveLedgerState(state: LedgerState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetLedgerState(): LedgerState {
  const fresh = createSampleData();
  saveLedgerState(fresh);
  return fresh;
}
