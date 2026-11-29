# Memento — optional session storage

The `session` skill resolves, reads, creates, and updates persistent work records.
`scripts/resolve-session.js` owns path configuration and legacy compatibility.
Defaults are `.memento/sessions/` and `.memento/branches/`; projects can configure
them independently through `.memento/config.json`.

The startup/branch-observation hook reports existing session locations and
configuration warnings. It does not create files, require a branch/session/issue
relationship, prompt before research on main, or remind the agent after tools.
Unchanged prompts have no model-facing output.

Existing `.claude/sessions/` records remain readable. The resolver supplies an
explicit migration command when migration is requested; it is never automatic.
See [storage details](context/sessions.md) and [the skill](skills/session/SKILL.md).

The consumer owns retention, tracking, task order, and whether a session is useful.

```bash
npm test --workspace memento
```
