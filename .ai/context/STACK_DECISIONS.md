# Stack Decisions — vibe-walkthrough-02

Records the technology choices made at project creation. Update this file when
architectural decisions change.

## Framework

| Layer | Choice | Notes |
|---|---|---|
| Framework | [vibe-framework](https://github.com/pmermel/vibe-framework) | AI-agnostic; supports Claude Code and OpenAI Codex |
| Template | Next.js (App Router) | TypeScript, standalone output for containerization |
| Adapter | container-app | Azure Container Apps deployment model |

## Frontend

| Layer | Choice |
|---|---|
| Runtime | Node.js 20 |
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | None configured — add as needed |

## Infrastructure

| Layer | Choice | Notes |
|---|---|---|
| Hosting | Azure Container Apps | Consumption plan, scale to zero |
| Registry | Azure Container Registry | System-assigned identity for pull auth |
| CI/CD | GitHub Actions | Reusable workflows from vibe-framework |
| Auth | OIDC (no long-lived secrets) | Per-environment federated credentials |
| Secrets | GitHub environment secrets | Scoped to preview / staging / production |

## Branch Model

| Branch | Purpose |
|---|---|
| `feature/*` | Feature development — triggers preview deploy |
| `develop` | Integration — triggers staging deploy |
| `main` | Production — triggers production deploy (approval required) |

## Conventions

- Commit format: Conventional Commits (`feat`, `fix`, `docs`, `chore`, etc.)
- Work queue: GitHub Issues
- Context handoff: GitHub state (branch, PR, issue comments) — not session memory
