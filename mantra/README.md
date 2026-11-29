# Mantra — troubleshooting and resource observations

The optional `mantra:troubleshoot` entry point contains one line: "Use your best
judgment for troubleshooting." It keeps existing invocations available without
adding a debugging procedure.

Resource hooks collect silently and inject no model instructions, reminders,
reflection, or counter commentary. The agent and project decide how to
investigate, verify, and complete the requested work.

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
