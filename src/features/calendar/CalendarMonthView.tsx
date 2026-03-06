import { eachDayOfInterval, endOfMonth, format, isSameDay, isSunday, parse, startOfMonth } from 'date-fns';
import { CalendarCategory, CalendarItem } from '../../types/domain';

export function CalendarMonthView({ month, items, categories, today, canEdit, onOpenEvent, onCreateDay }: { month: string; items: CalendarItem[]; categories: CalendarCategory[]; today: Date; canEdit: boolean; onOpenEvent: (item: CalendarItem) => void; onCreateDay: (isoDate: string) => void; }) {
  const date = parse(month, 'yyyy-MM', new Date());
  const days = eachDayOfInterval({ start: startOfMonth(date), end: endOfMonth(date) });

  return (
    <div className="grid grid-cols-7 gap-2 p-4">
      {days.map((day) => {
        const iso = format(day, 'yyyy-MM-dd');
        const dayItems = items.filter((i) => i.startDate <= iso && i.endDate >= iso && i.showOnGrid);
        return (
          <button key={iso} className={`min-h-32 rounded-lg border p-2 text-left ${isSameDay(day, today) ? 'border-brand-600' : ''} ${isSunday(day) ? 'bg-rose-50' : 'bg-white'}`} onClick={() => canEdit && onCreateDay(iso)}>
            <div className="text-xs font-medium">{format(day, 'dd')}</div>
            <div className="mt-1 space-y-1">
              {dayItems.map((item) => {
                const category = categories.find((c) => c.id === item.categoryId);
                return (
                  <div key={item.id} onClick={(e) => { e.stopPropagation(); onOpenEvent(item); }} className="cursor-pointer rounded border-l-4 bg-slate-50 px-1 py-0.5 text-[11px]" style={{ borderLeftColor: category?.color ?? '#64748b' }}>
                    {item.title}
                    {item.isSaturdayClass && <span className="ml-1 font-semibold text-amber-700">Sáb. Letivo</span>}
                  </div>
                );
              })}
            </div>
          </button>
        );
      })}
    </div>
  );
}
