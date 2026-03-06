import { addDoc, collection, deleteDoc, doc, getDocs, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { CalendarCategory, CalendarConfig, CalendarItem, CalendarKind } from '../types/domain';

export async function listCalendars(): Promise<CalendarConfig[]> {
  const snap = await getDocs(collection(db, 'calendars'));
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CalendarConfig, 'id'>) }));
}

export async function upsertCalendar(calendar: Partial<CalendarConfig> & { id?: string }) {
  if (calendar.id) {
    await updateDoc(doc(db, 'calendars', calendar.id), { ...calendar, updatedAt: serverTimestamp() });
    return calendar.id;
  }
  const ref = await addDoc(collection(db, 'calendars'), { ...calendar, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  return ref.id;
}

export async function listSubcollection<T>(calendarId: string, sub: 'items' | 'categories' | 'kinds'): Promise<T[]> {
  const snap = await getDocs(collection(db, 'calendars', calendarId, sub));
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as T));
}

export async function upsertItem(calendarId: string, item: CalendarItem) {
  await setDoc(doc(db, 'calendars', calendarId, 'items', item.id), item, { merge: true });
}

export async function deleteItem(calendarId: string, itemId: string) {
  await deleteDoc(doc(db, 'calendars', calendarId, 'items', itemId));
}

export async function saveCategory(calendarId: string, category: CalendarCategory) {
  await setDoc(doc(db, 'calendars', calendarId, 'categories', category.id), category, { merge: true });
}

export async function saveKind(calendarId: string, kind: CalendarKind) {
  await setDoc(doc(db, 'calendars', calendarId, 'kinds', kind.id), kind, { merge: true });
}
