import { CalendarCategory, CalendarConfig, CalendarKind, UserRole } from '../../types/domain';
import { CalendarManager } from './CalendarManager';
import { CategoryManager } from './CategoryManager';
import { KindManager } from './KindManager';
import { PermissionManager } from './PermissionManager';

export function SettingsModal({ open, onClose, role, calendars, calendar, categories, kinds }: { open: boolean; onClose: () => void; role: UserRole; calendars: CalendarConfig[]; calendar: CalendarConfig; categories: CalendarCategory[]; kinds: CalendarKind[]; }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="max-h-[90vh] w-full max-w-4xl overflow-auto rounded-lg bg-slate-50 p-4">
        <div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-semibold">Configurações administrativas</h2><button className="rounded border px-2 py-1" onClick={onClose}>Fechar</button></div>
        <div className="grid gap-3 md:grid-cols-2">
          <CalendarManager calendars={calendars} />
          <PermissionManager calendar={calendar} />
          <CategoryManager categories={categories} />
          <KindManager kinds={kinds} />
        </div>
        {role !== 'ADMIN' && <p className="mt-3 text-sm text-amber-700">Somente administradores podem alterar dados administrativos.</p>}
      </div>
    </div>
  );
}
