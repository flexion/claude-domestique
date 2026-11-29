# Silent resource observations

Claude and Codex hook manifests register `hooks/resources.js` for lifecycle and
tool events. The hook always returns `{}`; measurements never inject instructions
or trigger another model turn. Inputs carrying `agent_id` are skipped so child
agents do not consume the parent's measurement identity.

## Storage and API

Data lives under the host plugin data directory (`CLAUDE_PLUGIN_DATA` or
`PLUGIN_DATA`) in `resources/`, falling back to
`~/.cache/claude-domestique/mantra/resources`. SHA256 of
`JSON.stringify([host, session_id])` names the `.jsonl` journal and `.json` snapshot.
Known collector files untouched for 30 days are removed on session start.

`hooks/resources.js` exports `collect(input, { host, directory })`,
`readSnapshot(host, runId, { directory })`, and
`processInput(input, { host, directory })`. `collect` returns a report;
`readSnapshot` validates host/session identity; `processInput` collects silently.
CLI failures are diagnostic on stderr and do not block the host.

Reports retain schema version 1: host, run identity, observation time, coverage,
truncation, tokens, and metrics. Unknown values remain null rather than becoming
zero. Claude cache categories and Codex subset categories retain their native
semantics. Repeated usage snapshots are deduplicated. No combined token spend or
success score is produced. Normalization retains no prompt, tool arguments,
results, reasoning, or transcript path in the journal.

## Limits

Each invocation accepts at most 1 MiB input and reads at most 2 MiB each of the
journal and transcript. Oversized transcripts are skipped rather than reported
as complete prefix totals. Missing/malformed data is marked partial or truncated.
Snapshots may lag concurrent writes and usage records may lag completed turns.

Tool brackets measure receipt-to-receipt occupancy, including overhead/waits;
reported execution durations may overlap. Handoff gaps are not human attention.
Permission notifications do not establish distinct approval episodes. Thinking
time, billing, and unsupported latency measurements remain unknown. None of
these observations establishes whether the agent should continue or stop.
