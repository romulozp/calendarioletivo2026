import { format, parse } from 'date-fns';
import { CalendarItem } from '../../types/domain';

export function CalendarYearView({ months, items }: { months: string[]; items: CalendarItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2 xl:grid-cols-3">
      {months.map((m) => (
        <article key={m} className="rounded-lg border bg-white p-3">
          <h3 className="font-semibold capitalize">{format(parse(m, 'yyyy-MM', new Date()), 'MMMM/yyyy')}</h3>
          <ul className="mt-2 space-y-1 text-sm">
            {items.filter((i) => (i.referenceMonth ?? i.startDate.slice(0, 7)) === m).slice(0, 8).map((i) => <li key={i.id}>• {i.title}</li>)}
          </ul>
        </article>
      ))}
    </div>
  );
}
