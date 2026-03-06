import { useEffect, useMemo, useState } from 'react';
import { listCalendars, listSubcollection } from '../services/calendarService';
import { CalendarCategory, CalendarConfig, CalendarItem, CalendarKind, UserProfile } from '../types/domain';
import { canUserViewCalendar, getCalendarPermission } from '../utils/permissions';

export function useCalendars(user: UserProfile | null) {
  const [calendars, setCalendars] = useState<CalendarConfig[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [items, setItems] = useState<CalendarItem[]>([]);
  const [categories, setCategories] = useState<CalendarCategory[]>([]);
  const [kinds, setKinds] = useState<CalendarKind[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    listCalendars().then((all) => {
      const filtered = all.filter((c) => canUserViewCalendar(user, c) && !c.archived);
      setCalendars(filtered);
      setActiveId((prev) => prev || filtered[0]?.id || '');
      setLoading(false);
    });
  }, [user]);

  useEffect(() => {
    if (!activeId) return;
    Promise.all([
      listSubcollection<CalendarItem>(activeId, 'items'),
      listSubcollection<CalendarCategory>(activeId, 'categories'),
      listSubcollection<CalendarKind>(activeId, 'kinds')
    ]).then(([i, c, k]) => {
      setItems(i);
      setCategories(c.sort((a, b) => a.order - b.order));
      setKinds(k);
    });
  }, [activeId]);

  const activeCalendar = useMemo(() => calendars.find((c) => c.id === activeId), [calendars, activeId]);
  const permission = useMemo(() => (user && activeCalendar ? getCalendarPermission(user, activeCalendar) : { canView: false, canEdit: false }), [user, activeCalendar]);

  return { calendars, activeCalendar, setActiveId, items, categories, kinds, permission, loading };
}
