
# BillMadiPOS Monorepo

This repository contains the full BillMadiPOS system in a **monorepo**.

## Structure
```
billmadipos/
├─ apps/
│  ├─ web/        # Frontend PWA (Next.js)
│  └─ api/        # Backend API (Fastify)
├─ packages/
│  └─ shared/     # Shared types & constants
├─ worker/        # PDF / background jobs
├─ database/      # SQL migrations & seeds
├─ scripts/
└─ docs/
```

## Philosophy
- Offline-first
- Retry-safe billing
- Single source of truth
- Safe to scale later
# billmadipos
