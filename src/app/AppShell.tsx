import { useMemo, useState } from 'react';
import { Header } from '../components/Header';
import { Sidebar } from '../components/Sidebar';
import { ActivitiesView } from '../features/activities/ActivitiesView';
import { CalendarMonthView } from '../features/calendar/CalendarMonthView';
import { CalendarYearView } from '../features/calendar/CalendarYearView';
import { EventModal } from '../features/events/EventModal';
import { PrintPreview } from '../features/print/PrintPreview';
import { SettingsModal } from '../features/settings/SettingsModal';
import { useCalendars } from '../hooks/useCalendars';
import { useAuth } from '../hooks/useAuth';
import { CalendarItem, ViewMode } from '../types/domain';
import { resolveVisibleMonths } from '../utils/navMonths';
import { calculateStats, expandRecurringSaturday } from '../utils/events';
import { upsertItem } from '../services/calendarService';

export function AppShell() {
  const auth = useAuth();
  const calendarState = useCalendars(auth.user);
  const [viewMode, setViewMode] = useState<ViewMode>('month');
  const [activeMonth, setActiveMonth] = useState('');
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarItem | undefined>();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [printOpen, setPrintOpen] = useState(false);

  const months = resolveVisibleMonths(calendarState.activeCalendar?.navMonths ?? []);
  const currentMonth = activeMonth || months[0] || '';

  const visibleItems = useMemo(() => calendarState.items
    .flatMap(expandRecurringSaturday)
    .filter((i) => i.title.toLowerCase().includes(search.toLowerCase()))
    .filter((i) => selectedCategories.length === 0 || selectedCategories.includes(i.categoryId)), [calendarState.items, search, selectedCategories]);

  const monthItems = visibleItems.filter((i) => (i.referenceMonth ?? i.startDate.slice(0, 7)) === currentMonth || (i.startDate.slice(0, 7) <= currentMonth && i.endDate.slice(0, 7) >= currentMonth));
  const stats = calculateStats(visibleItems);

  const toggleCategory = (id: string) => setSelectedCategories((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  const saveEvent = async (item: CalendarItem) => {
    if (!calendarState.activeCalendar) return;
    await upsertItem(calendarState.activeCalendar.id, { ...item, referenceMonth: item.startDate.slice(0, 7) });
    setEventModalOpen(false);
  };

  return (
    <div className="min-h-screen lg:flex">
      <Sidebar
        calendars={calendarState.calendars}
        activeId={calendarState.activeCalendar?.id ?? ''}
        onSelectCalendar={calendarState.setActiveId}
        activeMonth={currentMonth}
        onSelectMonth={setActiveMonth}
        categories={calendarState.categories}
        selectedCategories={selectedCategories}
        onToggleCategory={toggleCategory}
        search={search}
        onSearch={setSearch}
      />
      <main className="flex-1">
        <Header calendar={calendarState.activeCalendar} viewMode={viewMode} onViewMode={setViewMode} onLogout={auth.logout} onPrint={() => setPrintOpen((v) => !v)} />
        <div className="p-4 text-sm text-slate-600">Dias letivos: {stats.totalSchoolDays} • Feriados: {stats.totalHolidays} • Sábados letivos: {stats.totalSaturdayClasses} • Total anual: {stats.totalAnnual}</div>
        {viewMode === 'month' && currentMonth && <CalendarMonthView month={currentMonth} items={monthItems} categories={calendarState.categories} today={new Date()} canEdit={calendarState.permission.canEdit} onOpenEvent={(e) => { setSelectedEvent(e); setEventModalOpen(true); }} onCreateDay={(date) => { setSelectedEvent({ id: '', title: '', description: '', kindId: calendarState.kinds[0]?.id ?? '', categoryId: calendarState.categories[0]?.id ?? '', startDate: date, endDate: date, allDay: true, showOnGrid: true, isSchoolDay: false, isHoliday: false, isSaturdayClass: false }); setEventModalOpen(true); }} />}
        {viewMode === 'year' && <CalendarYearView months={months} items={visibleItems} />}
        {viewMode === 'activities' && <ActivitiesView items={visibleItems} categories={calendarState.categories} />}
        {printOpen && calendarState.activeCalendar && <PrintPreview calendar={calendarState.activeCalendar} items={visibleItems} categories={calendarState.categories} />}
      </main>
      {!!calendarState.activeCalendar && !!auth.user && <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} role={auth.user.role} calendars={calendarState.calendars} calendar={calendarState.activeCalendar} categories={calendarState.categories} kinds={calendarState.kinds} />}
      <EventModal open={eventModalOpen} canEdit={calendarState.permission.canEdit} categories={calendarState.categories} kinds={calendarState.kinds} initial={selectedEvent} onClose={() => setEventModalOpen(false)} onSave={(item) => void saveEvent(item)} />
    </div>
  );
}
