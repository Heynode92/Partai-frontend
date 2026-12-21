# Coding governance — Partai Frontend

Read `AGENTS.md`, `RULES.md`, and `CHANGELOG.md` before changing code. Update the changelog for every implementation.

- Stack: Vite, React, TypeScript, Tailwind CSS, React Router.
- Use English for code, identifiers, comments, and documentation. UI language: Indonesian.
- Design: modern, professional, accessible, responsive, without excessively rounded UI.
- Never fabricate party officials, verified news, reports, membership statistics, addresses, election results, or official documents.
- No deceptive success states for workflows that require a backend.
- Do not collect NIK, political affiliation, or other sensitive information without secure backend, explicit consent, and legal/privacy review.
- Never expose secrets through VITE-prefixed environment variables. Verify any external data source.
- Do not reset databases or alter other repositories. Preserve previous implementation.
- Run typecheck and production build before production release.
