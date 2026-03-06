import { CalendarCategory, CalendarConfig } from '../types/domain';
import { monthLabel, resolveVisibleMonths } from '../utils/navMonths';

export function Sidebar({ calendars, activeId, onSelectCalendar, activeMonth, onSelectMonth, categories, selectedCategories, onToggleCategory, search, onSearch }: { calendars: CalendarConfig[]; activeId: string; onSelectCalendar: (id: string) => void; activeMonth: string; onSelectMonth: (month: string) => void; categories: CalendarCategory[]; selectedCategories: string[]; onToggleCategory: (id: string) => void; search: string; onSearch: (v: string) => void; }) {
  const calendar = calendars.find((c) => c.id === activeId);
  const months = resolveVisibleMonths(calendar?.navMonths ?? []);

  return (
    <aside className="w-full space-y-4 border-r bg-white p-4 lg:w-80">
      <div>
        <label className="mb-1 block text-xs font-medium">Calendário</label>
        <select value={activeId} onChange={(e) => onSelectCalendar(e.target.value)} className="w-full rounded-md border px-2 py-2 text-sm">
          {calendars.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium">Busca por título</label>
        <input value={search} onChange={(e) => onSearch(e.target.value)} className="w-full rounded-md border px-2 py-2 text-sm" placeholder="Pesquisar evento" />
      </div>
      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase text-slate-500">Meses visíveis</h3>
        <div className="grid grid-cols-2 gap-1">
          {months.map((m) => <button key={m} onClick={() => onSelectMonth(m)} className={`rounded px-2 py-1 text-left text-xs ${activeMonth===m?'bg-brand-50 text-brand-700':'bg-slate-50'}`}>{monthLabel(m)}</button>)}
        </div>
      </div>
      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase text-slate-500">Categorias</h3>
        <div className="space-y-1">
          {categories.map((c) => (
            <label className="flex items-center gap-2 text-sm" key={c.id}>
              <input type="checkbox" checked={selectedCategories.includes(c.id)} onChange={() => onToggleCategory(c.id)} />
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: c.color }} />
              {c.name}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
