# Aura ERP web

Staff workspace and client portal. UI-first: mock data, no Prisma, no Supabase.

## Run

```bash
npm install
npm run dev
```

Opens at [http://localhost:3000](http://localhost:3000).

## Demo

- **Continue as staff** → dashboard, CRM, inventory, projects, admin
- **Continue as client** → `/portal` (Oak & Co. demo projects)

Auth is stored in `localStorage` so navigation survives a refresh. Form changes live in memory and reset on refresh.

CRM contacts/deals never appear in Projects or the portal.

## Ports

| App | Port |
| --- | --- |
| Web | 3000 |
| Landing | 3002 |
| API (later) | 3001 |
