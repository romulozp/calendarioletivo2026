import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
import { UserProfile } from '../types/domain';

export async function listAllowedUsers(): Promise<UserProfile[]> {
  const snap = await getDocs(collection(db, 'allowedUsers'));
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<UserProfile, 'id'>) }));
}
