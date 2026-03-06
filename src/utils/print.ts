import { CalendarConfig, CalendarItem } from '../types/domain';
import { resolveVisibleMonths } from './navMonths';

export function buildPrintDataset(calendar: CalendarConfig, items: CalendarItem[]) {
  const months = resolveVisibleMonths(calendar.navMonths);
  return months.map((month) => ({
    month,
    items: items.filter((i) => (i.referenceMonth ?? i.startDate.slice(0, 7)) === month)
  }));
}
