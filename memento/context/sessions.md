# Session storage

Use the session skill for the current branch's resolved paths. `.memento/config.json`
can set `sessionsDir` and `branchesDir` independently, relative to the git root.
The resolver validates configuration and falls back to existing legacy records.

The hook reports an existing session on startup and when the branch changes. It
does not create files, require sessions, or prompt for updates after tool calls.
The project owns whether records are tracked, how long to retain them, and whether
branch metadata is useful. Existing records and templates remain compatible.
