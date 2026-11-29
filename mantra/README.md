# Mantra — resource observations

Mantra now supplies silent resource measurement only. It has no behavioral skills
and injects no model instructions, reminders, reflection, or counter commentary.
The agent decides how to investigate, verify, and complete the requested work.

Hooks preserve native usage categories and measurement coverage in per-session
JSON snapshots. They do not estimate thinking time, productivity, or billing.
See [the storage/API contract](context/resources.md).

The optional `scripts/statusline.js` formats host status data for the UI and does
not inject model context. Install only if you want the measurement integration;
disable the plugin's hooks in the host to stop collection. Codex hook trust still
applies.

```bash
npm test --workspace mantra
```
