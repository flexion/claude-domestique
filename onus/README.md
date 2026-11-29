# Onus — commits, pull requests, and tracker integration

Onus resolves tracker configuration and provides GitHub, JIRA, and Azure DevOps
work-item operations. Its commit and PR entry points apply project conventions,
offer fallback formats, and describe ordinary Git/GitHub usage. The agent and
project own planning, validation, authorization, and completion decisions.

| Skill | Integration |
| --- | --- |
| `commit` | Use the project's commit format, with a recommended fallback |
| `pr` | Use the project's PR format/template, with recommended fallbacks |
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
