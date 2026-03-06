import { format } from 'date-fns';
import { CalendarCategory, CalendarItem } from '../../types/domain';
import { sortedEvents } from '../../utils/events';

export function ActivitiesView({ items, categories }: { items: CalendarItem[]; categories: CalendarCategory[] }) {
  const sorted = sortedEvents(items);
  return (
    <div className="space-y-2 p-4">
      {sorted.map((i) => {
        const category = categories.find((c) => c.id === i.categoryId);
        return (
          <article key={i.id} className="rounded-md border bg-white p-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: category?.color ?? '#64748b' }} />
              <h3 className="font-medium">{i.title}</h3>
            </div>
            <p className="text-sm text-slate-600">{format(new Date(i.startDate), 'dd/MM/yyyy')} até {format(new Date(i.endDate), 'dd/MM/yyyy')}</p>
            <p className="mt-1 whitespace-pre-wrap text-sm">{i.description}</p>
          </article>
        );
      })}
    </div>
  );
}
