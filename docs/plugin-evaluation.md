# Evaluating retained plugins

`npm run validate:plugins` checks marketplace/host metadata and the skill catalog.
Jest suites exercise runtime behavior, including invoking the actual registered
hook commands. Neither establishes that a skill is selected by a live host.

## Skill selection probe

`scripts/probe-skill.js` runs an isolated agent against a plugin source directory:

```bash
node scripts/probe-skill.js --plugin agent-artifex --expect agent-artifex:design --prompt "Consult the tool-schema design reference for an MCP service."
node scripts/probe-skill.js --host codex --plugin agent-artifex --expect design --prompt "Consult the tool-schema design reference for an MCP service."
```

Exit 0 means the expected skill was selected, 1 means it was not, and 2 means the
probe could not establish the result. Claude invokes the native Skill tool;
Codex reads SKILL.md, so its invocation evidence is different. The probe reports
the actual CLI versions and loads the edited plugin from source.

Use disposable fixtures and inspect the probe's selected permissions before
running procedures that edit or execute code. Its default temporary workspace
avoids this repository's own instructions. `--cwd` selects a real repository;
the script refuses an initially dirty target, but Git cleanliness is not a
security boundary. Control optional global context and unrelated integrations
when interpreting results. Codex hook trust is a separate explicit opt-in.

## What to evaluate

Retained skills supply tracker/configuration protocols, session resolution,
communication/delegation integration, specialized AI-service evidence, or a
fresh-reader test. Check that the named capability works and that generic prompts
do not unnecessarily select it. Evaluate compositions that actually share state.

Selection alone does not establish better outcomes. If changing a skill to claim
an improvement, compare appropriate representative tasks under comparable host,
model, configuration and permission conditions. Do not introduce another generic
approval or completion-certification process to evaluate ordinary agent judgment.

Past evaluations mentioning retired skills are historical records. The removed
entry points and consumer migration are listed in [judgment-pruning.md](judgment-pruning.md).
