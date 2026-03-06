import { CalendarCategory } from '../../types/domain';

export function CategoryManager({ categories }: { categories: CalendarCategory[] }) {
  return (
    <section className="rounded border bg-white p-4">
      <h3 className="font-semibold">Categorias</h3>
      <ul className="mt-2 space-y-1 text-sm">{categories.map((c) => <li key={c.id}><span className="mr-2 inline-block h-3 w-3 rounded-full" style={{ backgroundColor: c.color }} />{c.name}</li>)}</ul>
    </section>
  );
}
