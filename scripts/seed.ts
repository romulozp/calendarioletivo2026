import { initializeApp } from 'firebase/app';
import { doc, getFirestore, setDoc } from 'firebase/firestore';

const app = initializeApp({
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID
});
const db = getFirestore(app);

async function seed() {
  await setDoc(doc(db, 'allowedUsers', 'admin@instituicao.edu.br'), { email: 'admin@instituicao.edu.br', role: 'ADMIN', active: true });
  await setDoc(doc(db, 'allowedUsers', 'editor@instituicao.edu.br'), { email: 'editor@instituicao.edu.br', role: 'EDITOR', active: true });
  await setDoc(doc(db, 'allowedUsers', 'viewer@instituicao.edu.br'), { email: 'viewer@instituicao.edu.br', role: 'VIEWER', active: true });

  const calendarId = 'calendario-base-2026';
  await setDoc(doc(db, 'calendars', calendarId), {
    name: 'Calendário Letivo 2026 (Base)', campus: 'Campus Centro', campusId: 'centro', course: 'Graduação', programName: 'Programas Integrados', calendarLabel: 'Base Institucional', yearRange: '2026', visibility: 'public', publicRead: true, editorEmails: ['editor@instituicao.edu.br'], navMonths: ['2026-01','2026-02','2026-03','2026-04','2026-05','2026-06','2026-07','2026-08','2026-09','2026-10','2026-11','2026-12'], archived: false, isStaging: false, createdBy: 'seed', updatedBy: 'seed', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
  });

  await setDoc(doc(db, 'calendars', calendarId, 'categories', 'aulas'), { id: 'aulas', name: 'Aulas', color: '#1d4ed8', order: 1 });
  await setDoc(doc(db, 'calendars', calendarId, 'categories', 'feriados'), { id: 'feriados', name: 'Feriados', color: '#dc2626', order: 2 });
  await setDoc(doc(db, 'calendars', calendarId, 'categories', 'avaliacoes'), { id: 'avaliacoes', name: 'Avaliações', color: '#9333ea', order: 3 });

  await setDoc(doc(db, 'calendars', calendarId, 'kinds', 'evento'), { id: 'evento', name: 'Evento', slug: 'evento' });
  await setDoc(doc(db, 'calendars', calendarId, 'kinds', 'atividade'), { id: 'atividade', name: 'Atividade', slug: 'atividade' });
  await setDoc(doc(db, 'calendars', calendarId, 'kinds', 'feriado'), { id: 'feriado', name: 'Feriado', slug: 'feriado' });

  await setDoc(doc(db, 'calendars', calendarId, 'items', 'inicio-semestre'), {
    id: 'inicio-semestre', title: 'Início do 1º semestre', description: 'Abertura oficial das atividades acadêmicas.', kindId: 'evento', categoryId: 'aulas', startDate: '2026-02-09', endDate: '2026-02-09', allDay: true, showOnGrid: true, isSchoolDay: true, isHoliday: false, isSaturdayClass: false, referenceMonth: '2026-02', recurrence: { mode: 'none' }
  });
  await setDoc(doc(db, 'calendars', calendarId, 'items', 'feriado-tiradentes'), {
    id: 'feriado-tiradentes', title: 'Feriado de Tiradentes', description: 'Feriado nacional.', kindId: 'feriado', categoryId: 'feriados', startDate: '2026-04-21', endDate: '2026-04-21', allDay: true, showOnGrid: true, isSchoolDay: false, isHoliday: true, isSaturdayClass: false, referenceMonth: '2026-04', recurrence: { mode: 'none' }
  });
  await setDoc(doc(db, 'calendars', calendarId, 'items', 'sabados-letivos-marco'), {
    id: 'sabados-letivos-marco', title: 'Sábado letivo de reposição', description: 'Reposição de conteúdo prático.', kindId: 'atividade', categoryId: 'aulas', startDate: '2026-03-07', endDate: '2026-03-07', allDay: true, showOnGrid: true, isSchoolDay: true, isHoliday: false, isSaturdayClass: true, referenceMonth: '2026-03', recurrence: { mode: 'weekly', until: '2026-03-28', weekdays: [6] }
  });
}

seed().then(() => console.log('Seed concluído com sucesso.'));
