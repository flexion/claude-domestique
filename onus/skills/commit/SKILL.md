---
name: commit
description: Use when creating a Git commit authorized by the request or project workflow.
argument-hint: "[message]"
---

# Commit

Use the project's commit instructions and format. Resolve Onus configuration
with `node <plugin-root>/scripts/config.js` from the consumer repository, where
`<plugin-root>` is `../..` from this skill directory. Its `commitFormat` supplies
configured defaults; project instructions take precedence.

Recommended fallback subject: `<verb> <specific change>`, for example
`fix parser crash on blank input`. An associated issue can prefix it as
`#<issue> - <subject>`. An optional short body can explain why or add context
beyond the subject.

Create the commit with Git. For a message kept in a file, use
`git commit --file <message-file>`. Report the resulting commit identifier.
