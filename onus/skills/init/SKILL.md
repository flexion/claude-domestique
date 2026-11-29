---
name: init
description: Use when setting up Onus tracker configuration or migrating its legacy configuration file.
argument-hint: "[--platform github|jira|azure] [--force] [--migrate]"
---

# Onus configuration

Resolve `<plugin-root>` as `../..` from this skill directory. From the consumer
repository, run `node <plugin-root>/scripts/config.js` to inspect
`{ source, path, config, error }`.

- `.onus/config.json` contains top-level Onus settings and wins when present.
- Legacy `onus` or `workItem` in `.claude/config.json` is read only when the new
  file is absent. A malformed new file does not fall back to legacy settings.
- `node <plugin-root>/scripts/init.js --migrate` copies legacy settings verbatim;
  it leaves the legacy file untouched and skips when the target already exists.
- `node <plugin-root>/scripts/init.js --platform github|jira|azure` creates new
  configuration. GitHub owner/repository can be detected from the Git remote;
  JIRA needs `jira.host`/`jira.project`, Azure needs `azure.org`/`azure.project`.
- `--force` explicitly replaces/merges configuration; preserve the user's choice
  and report whether the script created, skipped, or failed.

The scripts do not write project rules or agent instruction files. Commit and
branch formatting values are data for consumers, not mandatory plugin workflows.
