const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2026-04" or "2026-04-09" to "Apr 2026" */
export function formatMonth(value: string): string {
  const [y, m] = value.split('-');
  return `${MONTHS[Number(m) - 1]} ${y}`;
}

export function formatDay(value: string): string {
  const [y, m, d] = value.split('-');
  return `${Number(d)} ${MONTHS[Number(m) - 1]} ${y}`;
}

export function formatRange(start: string | null, end: string | null): string {
  if (!start) return 'Dates to be confirmed';
  return `${formatMonth(start)} to ${end ? formatMonth(end) : 'present'}`;
}

/** Whole months from a to b, both "YYYY-MM". */
export function monthsBetween(a: string, b: string): number {
  const [ay = 0, am = 0] = a.split('-').map(Number);
  const [by = 0, bm = 0] = b.split('-').map(Number);
  return (by - ay) * 12 + (bm - am);
}

/** Inclusive length, so April to June is three months. */
export function duration(start: string | null, end: string | null): string | null {
  if (!start || !end) return null;
  const total = monthsBetween(start, end) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  return [years && `${years} yr`, months && `${months} mo`].filter(Boolean).join(' ');
}
