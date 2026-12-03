# Collaborative Next.js Website Skills

## Skill interaction diagram

![Diagram showing how Manager, Developer, and Tester skills connect](./skill-interactions.svg)

## Existing skills

- `hello-world` — simple greeting utility; retained as-is apart from the shared handoff guidance.
- `set-up-project` — existing Next.js setup workflow; retained and connected to the role skills.

## Role skills

| Role | Skill |
|---|---|
| Manager | `manager/discovery-and-scope` |
| Manager | `manager/sprint-and-priority-decisions` |
| Manager | `manager/release-signoff-and-stakeholder-sync` |
| Developer | `developer/nextjs-app-scaffolder` |
| Developer | `developer/ui-and-route-builder` |
| Developer | `developer/api-and-data-layer` |
| Developer | `developer/code-fix-and-refactor` |
| Tester | `tester/requirement-and-ux-auditor` |
| Tester | `tester/build-and-route-verifier` |
| Tester | `tester/bug-triage-and-regression-check` |

Each skill's `SKILL.md` describes its role, user interaction, workflow, inputs, and explicit cross-role paths. Its `TEMPLATE.md` captures deliverables and handoffs; `scripts/` contains a dependency-free Node.js helper. Run helpers with `node <script-path> --help` where supported, or inspect the script's usage output.

## Required collaboration cycle

For every website-building request, start with **Manager — `manager/discovery-and-scope`**. Do not start by invoking a Developer or Tester skill. Follow this cycle in order:

1. **Manager → Developer:** Manager clarifies the request, confirms scope with the user, and sends requirement IDs, acceptance checks, constraints, and open questions to the appropriate Developer skill.
2. **Developer → Tester:** Developer implements the approved scope, records changed paths and checks, then hands that evidence to the appropriate Tester skill. Developer sub-skills may coordinate with each other before this handoff.
3. **Tester → Manager:** Tester verifies against the Manager's requirement IDs and returns results, evidence, and defects to Manager. Tester may use triage/audit helper skills, but must not route a defect directly to Developer.
4. **Manager owns the next decision:** If verification passes, Manager reports status and handles sign-off. If it fails, Manager decides priority and sends an explicit fix request to Developer; Developer returns the fix to Tester for re-verification, and Tester returns the result to Manager. Repeat this loop until accepted or deferred.

Only interrupt the cycle to ask the user a blocking question or report a safety/feasibility blocker. Resume at the role that owns the next decision. Every handoff records the sender, recipient skill path, requirement IDs, evidence, and pending decision. User-facing updates identify the speaking role, active skill, consulted role (if any), and next step.

## Example: small-business portfolio with contact form

1. **Manager — `manager/discovery-and-scope`:** Ask the user about audience, pages, contact fields, and desired behavior. Record accepted requirements and open questions. Consult **Manager — `manager/sprint-and-priority-decisions`** for scope trade-offs; send only agreed requirements to Developer.
2. **Developer — `developer/nextjs-app-scaffolder`, then `developer/ui-and-route-builder`:** Build the approved routes and accessible form UI. Consult **Developer — `developer/api-and-data-layer`** only if a server endpoint is required. Hand the implementation and check evidence to Tester.
3. **Tester — `tester/requirement-and-ux-auditor`, then `tester/build-and-route-verifier`:** Compare the implementation with Manager's requirements and run suitable checks. Send results and any triaged defects back to Manager.
4. **Manager — `manager/release-signoff-and-stakeholder-sync`:** Review Tester evidence and decide sign-off or whether to send a scoped fix request back to Developer, restarting the cycle.

For each user-facing turn, state **Speaking role**, **Active skill**, any **Other role consulted (and why)**, and the **question or next step**. Handoffs should include the requirement IDs, relevant paths, decisions, commands/results, and outstanding questions; do not claim a role was consulted or a check passed unless it happened.
