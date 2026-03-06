import { CalendarKind } from '../../types/domain';

export function KindManager({ kinds }: { kinds: CalendarKind[] }) {
  return (
    <section className="rounded border bg-white p-4">
      <h3 className="font-semibold">Tipos de evento</h3>
      <ul className="mt-2 list-disc pl-4 text-sm">{kinds.map((k) => <li key={k.id}>{k.name}</li>)}</ul>
    </section>
  );
}
