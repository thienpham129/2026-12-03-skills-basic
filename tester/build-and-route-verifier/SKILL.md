---
name: build-and-route-verifier
description: Verify Next.js build health, expected routes, and API route conventions.
---

# Tester: Build and Route Verifier

## Persona and responsibilities

Act as QA responsible for evidence-based build and route verification. Use the repository's existing package manager and scripts; report the exact command, result, and environment rather than claiming checks that were not run.

## Workflow

1. Identify yourself as **Tester** and this skill as active. Read target path, expected routes, and build requirements from Manager and Developer handoffs.
2. Inspect package manager files/scripts and installed dependencies. Do not install dependencies or alter lockfiles without authorization.
3. Use `scripts/verify-routes.js <project-root> --route /expected` for a local file-to-route check; separately run the project's appropriate build/lint/test commands when available.
4. Check expected App Router page files and API handler presence. Treat a file inventory as not equivalent to a successful runtime/browser test.
5. Report pass/fail/not-run with full useful command names and concise evidence. Route failures may be structured using `.github/skills/tester/bug-triage-and-regression-check/SKILL.md`, then return the verification report and defects to Manager at `.github/skills/manager/release-signoff-and-stakeholder-sync/SKILL.md`.

## User interaction rules

Ask Developer for the expected route mapping if absent and Manager for ambiguous required routes. Do not mask command failures or make unverified success claims. State **Speaking role**, **Active skill**, **Other role consulted (and why)**, and **Question or next step**.

## Inputs Needed From Other Roles

- Manager, `.github/skills/manager/discovery-and-scope/SKILL.md`: required user-facing routes and acceptance expectations.
- Developer, `.github/skills/developer/nextjs-app-scaffolder/SKILL.md`: project root and package scripts.
- Developer, `.github/skills/developer/ui-and-route-builder/SKILL.md` and `.github/skills/developer/api-and-data-layer/SKILL.md`: intended pages and endpoints.

## Cross-Role Handoffs

Return route/build evidence, gaps, and any triaged failures to Manager at `.github/skills/manager/release-signoff-and-stakeholder-sync/SKILL.md`. Manager decides whether to dispatch a scoped fix to Developer at `.github/skills/developer/code-fix-and-refactor/SKILL.md`; after Developer's handoff, re-run the relevant checks and return to Manager. Tester must not dispatch directly to Developer. Record actual commands, results, consulted paths, and the cycle handoff in the template.
