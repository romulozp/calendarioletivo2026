import { CalendarCategory, CalendarItem, CalendarKind } from '../../types/domain';
import { useState } from 'react';

const blank: CalendarItem = {
  id: '', title: '', description: '', kindId: '', categoryId: '', startDate: '', endDate: '', allDay: true, showOnGrid: true, isSchoolDay: false, isHoliday: false, isSaturdayClass: false, recurrence: { mode: 'none' }
};

export function EventModal({ open, canEdit, categories, kinds, initial, onClose, onSave }: { open: boolean; canEdit: boolean; categories: CalendarCategory[]; kinds: CalendarKind[]; initial?: CalendarItem; onClose: () => void; onSave: (item: CalendarItem) => void; }) {
  const [form, setForm] = useState<CalendarItem>(initial ?? blank);
  if (!open) return null;

  const submit = () => {
    if (!form.title || !form.startDate || !form.endDate) return;
    if (form.startDate > form.endDate) return;
    onSave({ ...form, id: form.id || crypto.randomUUID() });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="w-full max-w-xl rounded-lg bg-white p-4">
        <h3 className="text-lg font-semibold">{form.id ? 'Editar evento' : 'Novo evento'}</h3>
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          <input disabled={!canEdit} placeholder="Título" className="rounded border px-2 py-2" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <select disabled={!canEdit} className="rounded border px-2 py-2" value={form.kindId} onChange={(e) => setForm({ ...form, kindId: e.target.value })}>{kinds.map((k) => <option key={k.id} value={k.id}>{k.name}</option>)}</select>
          <select disabled={!canEdit} className="rounded border px-2 py-2" value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
          <input disabled={!canEdit} type="date" className="rounded border px-2 py-2" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
          <input disabled={!canEdit} type="date" className="rounded border px-2 py-2" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
          <label className="flex items-center gap-2"><input type="checkbox" disabled={!canEdit} checked={form.isSaturdayClass} onChange={(e) => setForm({ ...form, isSaturdayClass: e.target.checked })} /> Sábado letivo</label>
          <label className="flex items-center gap-2"><input type="checkbox" disabled={!canEdit} checked={form.isSchoolDay} onChange={(e) => setForm({ ...form, isSchoolDay: e.target.checked })} /> Conta dia letivo</label>
          <label className="flex items-center gap-2"><input type="checkbox" disabled={!canEdit} checked={form.isHoliday} onChange={(e) => setForm({ ...form, isHoliday: e.target.checked })} /> Feriado</label>
        </div>
        <textarea disabled={!canEdit} className="mt-2 w-full rounded border px-2 py-2" rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <div className="mt-3 flex justify-end gap-2">
          <button className="rounded border px-3 py-1.5" onClick={onClose}>Fechar</button>
          {canEdit && <button className="rounded bg-brand-600 px-3 py-1.5 text-white" onClick={submit}>Salvar</button>}
        </div>
      </div>
    </div>
  );
}
