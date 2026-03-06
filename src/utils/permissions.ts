import { CalendarConfig, CalendarPermission, UserProfile } from '../types/domain';
import { normalizeEmail } from './email';

export function canUserViewCalendar(user: UserProfile, calendar: CalendarConfig): boolean {
  if (user.role === 'ADMIN') return true;
  const isAuthorized = calendar.editorEmails.map(normalizeEmail).includes(normalizeEmail(user.email));
  if (user.role === 'VIEWER') return calendar.visibility === 'public' && calendar.publicRead;
  if (calendar.visibility === 'public') return true;
  if (calendar.visibility === 'editors') return isAuthorized;
  return false;
}

export function getCalendarPermission(user: UserProfile, calendar: CalendarConfig): CalendarPermission {
  if (!canUserViewCalendar(user, calendar)) return { canView: false, canEdit: false, readOnlyReason: 'Sem permissão de visualização.' };
  if (user.role === 'ADMIN') return { canView: true, canEdit: true };
  const isAuthorized = calendar.editorEmails.map(normalizeEmail).includes(normalizeEmail(user.email));
  if (user.role === 'EDITOR' && isAuthorized) return { canView: true, canEdit: true };
  return { canView: true, canEdit: false, readOnlyReason: 'Modo somente leitura para este calendário.' };
}
