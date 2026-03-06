# Calendário Letivo Institucional

Aplicação web completa para gestão de calendários letivos institucionais com autenticação Firebase, permissões por papel e por calendário, visualizações mensal/anual/atividades, filtros, busca, impressão e exportação PDF.

## Stack
- React + TypeScript + Vite
- Tailwind CSS
- Firebase Authentication
- Cloud Firestore
- date-fns
- lucide-react
- html2canvas + jsPDF (PDF de múltiplas páginas)

## Estrutura de pastas
- `src/app`: bootstrap e shell principal
- `src/components`: layout/shared UI
- `src/features`: módulos de domínio (calendar, events, print, settings, activities)
- `src/hooks`: estado e integração
- `src/services`: acesso Firebase
- `src/utils`: regras críticas isoladas (permissões, navMonths, estatísticas, impressão)
- `src/types`: contratos TypeScript
- `src/firebase`: inicialização SDK
- `scripts`: seed inicial

## Modelo de dados (Firestore)
- `calendars/{calendarId}`: configuração do calendário
- `calendars/{calendarId}/categories/{id}`
- `calendars/{calendarId}/kinds/{id}`
- `calendars/{calendarId}/items/{id}`
- `allowedUsers/{email}`: perfil e ativação

## Configuração do Firebase
1. Crie projeto Firebase e habilite Authentication (Google).
2. Habilite Cloud Firestore em modo produção.
3. Configure `.env` baseado em `.env.example`.
4. Publique regras com `firebase deploy --only firestore:rules`.

## Execução local
```bash
npm install
npm run dev
```

## Seed inicial
```bash
npm run seed
```
Popula usuários (`ADMIN`, `EDITOR`, `VIEWER`), calendário base 2026, categorias, tipos e eventos incluindo sábado letivo recorrente.

## Deploy
- Firebase Hosting ou outro host estático para build do Vite.
- Recomendado CI com `npm run build` antes do deploy.

## Limitações conhecidas
- Exportação PDF usa renderização HTML (html2canvas+jsPDF), com paginação por recorte vertical.
- Operações administrativas estão estruturadas e visualizadas na UI; ajustes finos de CRUD administrativo podem ser evoluídos sem quebrar contrato de tipos.

## Próximos passos
- Realtime listeners (`onSnapshot`) para atualização colaborativa em tempo real.
- Auditoria de ações administrativas.
- Testes automatizados (unitário + integração).
