# Onus — tracker integration

Onus resolves tracker configuration and provides GitHub, JIRA, and Azure DevOps
work-item operations. It does not supply ordinary Git, PR-writing, completion,
planning, or acceptance-criteria judgment workflows.

| Skill | Integration |
| --- | --- |
| `init` | Create or migrate `.onus/config.json` |
| `fetch` | Retrieve a work item |
| `create` | Create an item with the project-required fields |
| `update` | Change fields, comments, assignment, or state |
| `close` | Use the project's completion transition |

See [tracker protocols](context/work-items.md). `.onus/config.json` takes
precedence over the legacy `onus`/`workItem` section in `.claude/config.json`.
`init --migrate` copies legacy values without changing the old file; existing
configuration is preserved unless replacement is requested.

The hook identifies the current branch's issue and reads the optional local cache.
It reports changed issue context/configuration warnings without prescribing what
to do with that item. Unchanged prompts do not repeat status or commit reminders.
Project conventions own authorization, required fields, and lifecycle transitions.

```bash
npm test --workspace onus
```
