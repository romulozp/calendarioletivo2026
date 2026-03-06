import { LogOut, Printer } from 'lucide-react';
import { CalendarConfig, ViewMode } from '../types/domain';

export function Header({ calendar, viewMode, onViewMode, onLogout, onPrint }: { calendar?: CalendarConfig; viewMode: ViewMode; onViewMode: (mode: ViewMode) => void; onLogout: () => Promise<void>; onPrint: () => void; }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b bg-white p-4">
      <div>
        <h2 className="text-lg font-semibold">{calendar?.name ?? 'Selecione um calendário'}</h2>
        <p className="text-xs text-slate-500">{calendar?.campus} • {calendar?.course} • {calendar?.yearRange}</p>
      </div>
      <div className="flex items-center gap-2">
        {(['month', 'year', 'activities'] as ViewMode[]).map((mode) => (
          <button key={mode} onClick={() => onViewMode(mode)} className={`rounded-md px-3 py-1.5 text-sm ${mode === viewMode ? 'bg-brand-600 text-white' : 'bg-slate-100'}`}>
            {mode === 'month' ? 'Mês' : mode === 'year' ? 'Ano' : 'Atividades'}
          </button>
        ))}
        <button className="rounded-md border px-3 py-1.5 text-sm" onClick={onPrint}><Printer className="mr-1 inline h-4"/>Imprimir/PDF</button>
        <button className="rounded-md border px-3 py-1.5 text-sm" onClick={() => void onLogout()}><LogOut className="mr-1 inline h-4"/>Sair</button>
      </div>
    </header>
  );
}
