const auFormatter = new Intl.NumberFormat('en-AU', {
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

/** Format as whole dollars: $1,234 or −$1,234 */
export function money(value: number): string {
  if (value < -0.5) return `−$${auFormatter.format(Math.round(Math.abs(value)))}`;
  return `$${auFormatter.format(Math.round(Math.abs(value)))}`;
}

/** Format as percentage: 6.00% */
export function percent(value: number, decimals = 2): string {
  return value.toFixed(decimals) + '%';
}

/** Format months as "24 yrs 6 mths", or "—" for zero/negative. */
export function duration(totalMonths: number): string {
  const m = Math.round(totalMonths);
  if (m <= 0) return '—';
  const y = Math.floor(m / 12);
  const mo = m % 12;
  const parts: string[] = [];
  if (y) parts.push(`${y} yr${y > 1 ? 's' : ''}`);
  if (mo) parts.push(`${mo} mth${mo > 1 ? 's' : ''}`);
  return parts.join(' ') || '—';
}
