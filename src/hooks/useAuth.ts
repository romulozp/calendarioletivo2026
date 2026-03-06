import { useEffect, useState } from 'react';
import { authService } from '../services/authService';
import { listAllowedUsers } from '../services/userService';
import { UserProfile } from '../types/domain';
import { normalizeEmail } from '../utils/email';

export function useAuth() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = authService.subscribe(async (firebaseUser) => {
      if (!firebaseUser?.email) {
        setUser(null);
        setLoading(false);
        return;
      }
      const users = await listAllowedUsers();
      const found = users.find((u) => normalizeEmail(u.email) === normalizeEmail(firebaseUser.email!));
      setUser(found ?? { id: 'guest', email: firebaseUser.email, role: 'VIEWER', active: true });
      setLoading(false);
    });
    return unsub;
  }, []);

  return { user, loading, login: authService.loginWithGoogle, logout: authService.logout };
}
