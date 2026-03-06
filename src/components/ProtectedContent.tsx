import { ReactNode } from 'react';
import { UserProfile } from '../types/domain';

export function ProtectedContent({ user, children }: { user: UserProfile | null; children: ReactNode }) {
  if (!user) return <div className="p-8">Sem permissão.</div>;
  if (!user.active) return <div className="p-8">Usuário inativo.</div>;
  return <>{children}</>;
}
