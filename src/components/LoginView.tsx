export function LoginView({ onLogin }: { onLogin: () => Promise<unknown> }) {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md rounded-xl border bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold">Calendário Letivo Institucional</h1>
        <p className="mt-2 text-sm text-slate-600">Acesse com sua conta institucional para continuar.</p>
        <button className="mt-6 w-full rounded-md bg-brand-600 px-4 py-2 font-medium text-white hover:bg-brand-700" onClick={() => void onLogin()}>
          Entrar com Google
        </button>
      </div>
    </div>
  );
}
