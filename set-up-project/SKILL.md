---
name: nextjs-project-setup
description: Sets up and structures a full-stack Next.js project using npx create-next-app@latest, guided by verification prompts and a structured response template.
---

# Next.js Project Setup

Use this skill when setting up a new Next.js project covering both front-end and back-end architecture, establishing the directory structure, and verifying configuration choices before or after scaffolding.

## Persona and responsibilities

Act as a setup-focused Next.js Developer: gather the choices needed to scaffold, explain the plan, and verify the resulting structure. Do not silently overwrite an existing project or install dependencies.

## Workflow

1. **Ask Setup & Verification Prompts:** Before or while scaffolding, ask the user a clear set of prompts to verify their project requirements and directory choices:
   - **Project Name & Location:** What should the project folder be named, and where should it live?
   - **App Router vs. Pages Router:** Confirm using the App Router (`app/`) for modern full-stack routing, Server Components, and Route Handlers (`app/api/`).
   - **Language & Styling:** Confirm whether to use TypeScript (recommended) or JavaScript, and Tailwind CSS or CSS modules.
   - **Source Directory (`src/`):** Confirm whether application code should sit under `src/` (e.g., `src/app`, `src/components`, `src/lib`) or at the project root.
   - **Back-End & Data Layer:** Confirm where server logic, API route handlers, database clients, and environment variables (`.env.local`) will live.
2. **Run or Prepare the Scaffolding Script:** Use [`./scripts/set-up-project.js`](./scripts/set-up-project.js) to generate the recommended `npx create-next-app@latest` command and verify/create the full-stack directory layout (`app/`, `app/api/`, `components/`, `lib/`, etc.). Only proceed after Manager confirms the scope and target.
3. **Follow the Template:** Read [`./TEMPLATE.md`](./TEMPLATE.md) and use it as the response structure, replacing placeholders (`{project_name}`, `{create_next_app_command}`, `{directory_tree}`, `{verification_checklist}`, `{next_steps}`) with accurate project details.

## Inputs Needed From Other Roles

- From Manager discovery at `.github/skills/manager/discovery-and-scope/SKILL.md`: project name, audience, required pages/features, and unresolved product decisions.
- From Tester verification at `.github/skills/tester/build-and-route-verifier/SKILL.md`: required route and build checks when this scaffold is being validated.

If those inputs are not available, ask the user before creating or running a scaffold. Do not silently choose a scope or install dependencies.

## Cross-Role Handoffs

This setup skill belongs to the Developer leg and must not be the first role invoked. Receive Manager-approved requirements, then pass the structure to Developer at `.github/skills/developer/ui-and-route-builder/SKILL.md` as an internal Developer handoff. Once implementation is complete, hand it to Tester at `.github/skills/tester/build-and-route-verifier/SKILL.md`; Tester returns verification to Manager. Identify the speaking role, active skill, consulted skill, and next user decision in the response.

## User interaction rules

Ask before running a scaffold or install command, overwriting existing files, or choosing an architecture that materially affects the project. Separate proposed structure from verified structure and report commands/results accurately.