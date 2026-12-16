export function formatCurrency(amount: number, currency: string = '₹'): string {
  const abs = Math.abs(amount);
  const locale = currency === '₹' || currency === '₨' ? 'en-IN' : 'en-US';
  const formatted = new Intl.NumberFormat(locale, {
    maximumFractionDigits: Number.isInteger(abs) ? 0 : 2,
    minimumFractionDigits: Number.isInteger(abs) ? 0 : 2,
  }).format(abs);
  return amount < 0 ? `-${currency}${formatted}` : `${currency}${formatted}`;
}

export function formatSignedCurrency(amount: number, currency: string = '₹'): string {
  if (amount > 0) {
    return `+${formatCurrency(amount, currency)}`;
  }
  return formatCurrency(amount, currency);
}

export function formatNumber(val: number, maxDecimals: number = 2): string {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: maxDecimals,
  }).format(val);
}

export function formatDate(isoDate: string): string {
  if (!isoDate) return '—';
  const parts = isoDate.split('-');
  if (parts.length === 3) {
    const year = Number(parts[0]);
    const month = Number(parts[1]) - 1;
    const day = Number(parts[2]);
    const d = new Date(year, month, day);
    if (!Number.isNaN(d.getTime())) {
      return d.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
    }
  }
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatShortUnit(unit: string | null | undefined): string {
  if (!unit) return 'unit';
  if (unit === 'Quintals') return 'qtl';
  if (unit === 'Tonnes') return 't';
  if (unit === 'Bags') return 'bag';
  return unit;
}
