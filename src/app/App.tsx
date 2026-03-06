import { AppShell } from './AppShell';
import { LoadingState } from '../components/LoadingState';
import { LoginView } from '../components/LoginView';
import { useAuth } from '../hooks/useAuth';
import { ProtectedContent } from '../components/ProtectedContent';

export function App() {
  const { user, loading, login } = useAuth();

  if (loading) return <LoadingState text="Carregando sessão e permissões..." />;
  if (!user) return <LoginView onLogin={login} />;

  return (
    <ProtectedContent user={user}>
      <AppShell />
    </ProtectedContent>
  );
}
