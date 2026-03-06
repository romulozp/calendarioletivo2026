import { compareAsc, eachDayOfInterval, format, isSaturday } from 'date-fns';
import { CalendarItem } from '../types/domain';

export function expandRecurringSaturday(item: CalendarItem): CalendarItem[] {
  if (!item.isSaturdayClass || item.recurrence?.mode !== 'weekly' || !item.recurrence.until) return [item];
  const days = eachDayOfInterval({ start: new Date(item.startDate), end: new Date(item.recurrence.until) }).filter(isSaturday);
  return days.map((day, index) => ({ ...item, id: `${item.id}-r${index}`, startDate: format(day, 'yyyy-MM-dd'), endDate: format(day, 'yyyy-MM-dd') }));
}

export function sortedEvents(items: CalendarItem[]): CalendarItem[] {
  return [...items].sort((a, b) => compareAsc(new Date(a.startDate), new Date(b.startDate)));
}

export function calculateStats(items: CalendarItem[]) {
  const totalSchoolDays = items.filter((i) => i.isSchoolDay).length;
  const totalHolidays = items.filter((i) => i.isHoliday).length;
  const totalSaturdayClasses = items.filter((i) => i.isSaturdayClass).length;
  return { totalSchoolDays, totalHolidays, totalSaturdayClasses, totalAnnual: items.length };
}
