import { CalendarConfig } from '../../types/domain';

export function CalendarManager({ calendars }: { calendars: CalendarConfig[] }) {
  return (
    <section className="rounded border bg-white p-4">
      <h3 className="font-semibold">Gestão de calendários</h3>
      <ul className="mt-2 space-y-1 text-sm">{calendars.map((c) => <li key={c.id}>{c.name} — {c.visibility} — {c.archived ? 'Arquivado' : 'Ativo'}</li>)}</ul>
    </section>
  );
}
