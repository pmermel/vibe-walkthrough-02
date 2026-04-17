# vibe-walkthrough-02

Generated project using vibe-framework.

## Branch rules
- Always work on `feature/<topic>` branches
- Never push directly to `develop` or `main`
- Open a PR to `develop` when the feature is ready

## Commit format
```
<type>(<scope>): <short description>
```
Types: feat, fix, docs, chore, test, refactor

## Pipeline
- Feature branch PR → preview Container App deployed → URL posted to PR
- Merge to develop → staging updated
- develop → main → production (approval required)

## Context
See `.ai/context/` for conventions and stack decisions.
