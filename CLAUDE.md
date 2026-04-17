# vibe-walkthrough-02

Generated project using [vibe-framework](https://github.com/pmermel/vibe-framework).

## Quick start

```bash
npm ci
npm run dev   # http://localhost:3000
npm test
```

## Branch model

`feature/*` → `develop` (staging) → `main` (production, requires approval)

Always create a `feature/<topic>` branch before making changes. Never commit directly
to `develop` or `main`.

## Shared context

See `.ai/context/` for conventions, stack decisions, and Azure targets.

## Pipeline

Push to a feature branch → GitHub Actions deploys a preview Container App and posts
the URL to the PR. Merge to `develop` → staging updates. Approve and merge to
`main` → production deploys.
