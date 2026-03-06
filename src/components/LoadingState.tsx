export function LoadingState({ text = 'Carregando...' }: { text?: string }) {
  return <div className="p-6 text-sm text-slate-600">{text}</div>;
}
