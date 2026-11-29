# Mantra — troubleshooting

The optional `mantra:troubleshoot` entry point contains one line: "Use your best
judgment for troubleshooting." It keeps existing invocations available without
adding a debugging procedure.

Mantra is a skill-only plugin. The agent and project decide how to investigate,
verify, and complete the requested work.

## Migration

Resource collection, metrics storage/reporting, and the statusline script have
been removed, along with all Claude and Codex hooks. Remove any explicit host
configuration pointing at the retired hooks or `mantra/scripts/statusline.js`
when upgrading. Existing measurement files are left untouched.
