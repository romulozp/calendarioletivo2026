import { CalendarConfig } from '../../types/domain';

export function PermissionManager({ calendar }: { calendar: CalendarConfig }) {
  return (
    <section className="rounded border bg-white p-4">
      <h3 className="font-semibold">Permissões do calendário</h3>
      <p className="text-sm text-slate-600">Visibilidade: {calendar.visibility}</p>
      <p className="text-sm text-slate-600">Editores autorizados: {calendar.editorEmails.join(', ') || 'Nenhum'}</p>
    </section>
  );
}
