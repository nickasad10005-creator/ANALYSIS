---
name: Porting a full existing repo into this workspace's artifact structure
description: When a user asks to clone/continue an existing GitHub repo that already matches this project's pnpm-workspace conventions (same artifact layout, OpenAPI-first API, Drizzle schema), prefer direct file porting over the design-subagent-first workflow.
---

If a cloned source repo already has the same shape as this workspace (artifacts/<name> react-vite frontend, artifacts/api-server, lib/api-spec/openapi.yaml, lib/db/src/schema), it was very likely originally scaffolded from the same template. In that case:

- Diff config files (vite.config.ts, tsconfig.json, package.json, main.tsx) before touching them — they are often byte-identical to the fresh scaffold, so no merge work is needed.
- Copy `openapi.yaml`, DB schema files, route handlers, and seed data files directly rather than hand-writing them from scratch.
- Copy the entire frontend `src/` tree (pages, components, hooks, lib, index.css, App.tsx) directly rather than delegating to a design subagent — the design subagent path is for building new UI, not restoring a known-good existing one.
- Still run the standard pipeline afterward: `pnpm --filter @workspace/api-spec run codegen`, `pnpm --filter @workspace/db run push`, then typecheck each touched package.

**Why:** The react-vite skill mandates a design subagent for "first builds," but that guidance targets net-new UI creation. Re-deriving a fully-formed, already-designed app from scratch via a subagent wastes time and risks losing fidelity to the original when the source is already a complete, working reference implementation in the same stack.

**How to apply:** Only skip the design subagent when the source repo is a genuine 1:1 stack match (same monorepo conventions) and the goal is restoration/continuation, not a new design direction. If the user wants a redesign or the source uses a different stack, follow the normal skill workflow instead.
