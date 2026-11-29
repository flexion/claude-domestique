---
name: implement
description: Use when implementing AI-service contract checks, tool-selection evaluations, response-accuracy tests, or multi-turn evaluation harnesses.
---

# AI-service evaluation recipes

Paths are relative to this skill. Use the relevant executable patterns:

| Property | Reference |
| --- | --- |
| Description-quality checks | `references/tool-descriptions.md` |
| Server schemas, errors and recovery | `references/server-correctness.md` |
| Tool selection and agent behavior | `references/agent-behavior.md` |
| Response accuracy | `references/response-accuracy.md` |
| Multi-turn/coreference behavior | `references/chatbot-testing.md` |

Design references live at `../design/references/`; source evidence is indexed in
`../../references/evidence.md`. These are domain techniques and examples, not a
mandatory development lifecycle. Use the consumer's existing stack and protocol
version; an example harness is not a requirement to replace working infrastructure.
