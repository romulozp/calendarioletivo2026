import { parse, format } from 'date-fns';
import { FALLBACK_NAV_MONTHS } from '../constants/defaults';

export function resolveVisibleMonths(navMonths: string[]): string[] {
  const base = navMonths.length ? navMonths : FALLBACK_NAV_MONTHS;
  return [...new Set(base)]
    .filter((m) => /^\d{4}-\d{2}$/.test(m))
    .sort((a, b) => parse(a, 'yyyy-MM', new Date()).getTime() - parse(b, 'yyyy-MM', new Date()).getTime());
}

export function monthLabel(yyyymm: string): string {
  return format(parse(yyyymm, 'yyyy-MM', new Date()), 'MMMM/yyyy');
}
