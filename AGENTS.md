# AGENTS.md

## Cursor Cloud specific instructions

### Repository layout

The repo root is the HostKit Analytics Platform (React + Vite + TypeScript). Historically only `github-export.zip` was committed; source files live at the workspace root after extraction. If you only see the zip, run:

```bash
unzip -o github-export.zip
```

See `COPY-COMPONENTS.md` for components/services that were never included in the export.

### Services

| Service | Required? | Command | Port |
|---------|-----------|---------|------|
| Vite dev server | Yes | `npm run dev` | 3000 |

No backend, database, or Docker services are required for the current mock-auth UI flow.

### Standard commands

| Task | Command |
|------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` (add `-- --host 0.0.0.0` in cloud VMs) |
| Lint | `npm run lint` |
| Build | `npm run build` |
| Preview prod build | `npm run preview` |

There is no `npm test` script configured.

### Gotchas

- **`@radix-ui/react-sheet`** was removed from `package.json` — that package does not exist on npm; sheet UI uses `vaul` instead.
- **Tailwind v4** needs `@tailwindcss/postcss` and `@import "tailwindcss"` at the top of `styles/globals.css`.
- **`tsconfig.json`** excludes `vite.config.ts` and `tailwind.config.ts` so `tsc` does not conflict with `tsconfig.node.json` project references.
- **Vite `open: true`** in `vite.config.ts` will try to open a browser locally; harmless in headless cloud VMs.
- The export is **partial**: only minimal routing/auth stubs exist under `components/` and `contexts/`. Full 30+ tool pages from the README are not in the repo.

### Hello-world verification

1. `npm run dev`
2. Open http://localhost:3000
3. Sign in with any email/password (mock auth stores a token in `localStorage`)
4. Confirm the Analytics Dashboard shows subscription and account cards
5. Log out to return to the login page
