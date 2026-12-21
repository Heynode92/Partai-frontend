# Partai Frontend

Vite + React + TypeScript + Tailwind CSS public website for an Indonesian political organization.

## Run locally (Windows PowerShell)

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

## Validate

```powershell
npm run typecheck
npm run build
```

Routes: `/`, `/profil`, `/visi-misi`, `/program`, `/program/:slug`, `/berita`, `/berita/:slug`, `/struktur`, `/tokoh`, `/tokoh/:slug`, `/agenda`, `/wilayah`, `/transparansi`, `/dokumen`, `/keanggotaan`, `/aspirasi`, `/kontak`.

All official news, documents, leadership and location information require verified backend content. Sample programme copy is illustrative, not an official political commitment. Browser history fallback to index.html is required when deploying SPA routes.

Read AGENTS.md, RULES.md, and CHANGELOG.md before changing code.
