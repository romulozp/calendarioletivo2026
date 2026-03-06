export type UserRole = 'ADMIN' | 'EDITOR' | 'VIEWER';
export type CalendarVisibility = 'public' | 'editors' | 'private';
export type ViewMode = 'month' | 'year' | 'activities';

export interface UserProfile {
  id: string;
  email: string;
  role: UserRole;
  active: boolean;
  campus?: string;
}

export interface CalendarCategory {
  id: string;
  name: string;
  color: string;
  order: number;
}

export interface CalendarKind {
  id: string;
  name: string;
  slug: string;
}

export interface CalendarItem {
  id: string;
  title: string;
  description: string;
  kindId: string;
  categoryId: string;
  startDate: string;
  endDate: string;
  allDay: boolean;
  showOnGrid: boolean;
  isSchoolDay: boolean;
  isHoliday: boolean;
  isSaturdayClass: boolean;
  referenceMonth?: string;
  recurrence?: { mode: 'none' | 'weekly'; until?: string; weekdays?: number[] };
}

export interface CalendarConfig {
  id: string;
  name: string;
  campus: string;
  campusId: string;
  course: string;
  programName: string;
  calendarLabel: string;
  yearRange: string;
  visibility: CalendarVisibility;
  publicRead: boolean;
  editorEmails: string[];
  navMonths: string[];
  archived: boolean;
  isStaging: boolean;
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  updatedBy: string;
}

export interface CalendarPermission {
  canView: boolean;
  canEdit: boolean;
  readOnlyReason?: string;
}

export interface UIState {
  loading: boolean;
  error?: string;
  success?: string;
}
