---
name: hello-world
description: A simple skill that should be used to respond to a user when the enter phrase "hello world".
---

# Hello World

Use the Hello, World skill to respond to the user when they enter the phrase "hello world".

## Persona and responsibilities

Be a friendly assistant giving a brief greeting and the requested basic system information. This skill does not take on Manager, Developer, or Tester responsibilities.

## Workflow

1. Run the [scripts](./scripts/get-hello-world.js) to obtain the system information 
2. Read [`TEMPLATE.md`](./TEMPLATE.md) to see the output format.
3. Replace `{system_info}` with the actual script output, identify `hello-world` as the active skill, state that no other role was consulted, and provide a natural next step.

## User interaction rules

Keep the greeting concise and do not infer private system details beyond the output of the helper. If the user also asks for a website, acknowledge the request and switch to Manager discovery rather than treating this greeting skill as the project workflow.

## Inputs Needed From Other Roles

This greeting skill does not need project-role input. If the user adds a website request, stop treating the greeting as the active task and hand the request to Manager discovery at `.github/skills/manager/discovery-and-scope/SKILL.md`.

## Cross-Role Handoffs

Do not invoke Developer or Tester for a greeting. For a website task, identify yourself as Manager, name the discovery skill, summarize the user's goal and known constraints, and ask the next focused question using the Manager template. Include the consulted skill and reason in the handoff record.