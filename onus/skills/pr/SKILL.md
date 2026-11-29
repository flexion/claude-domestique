---
name: pr
description: Use when creating a pull request authorized by the request or project workflow.
argument-hint: "[title]"
---

# Pull request

Use the project's PR instructions, title format, and template. Resolve Onus
configuration with `node <plugin-root>/scripts/config.js` from the consumer
repository, where `<plugin-root>` is `../..` from this skill directory.
Its `commitFormat` supplies a default title format; project instructions take
precedence.

Recommended fallback title: `<verb> <specific change>`, optionally prefixed by
an associated `#<issue> - `. Without a project template, a brief body can use:

```text
<What changed and why, in a sentence or two.>

Validation: <Checks run and results, or what remains unchecked.>
```

Create the PR with the available GitHub integration or CLI, for example:

```bash
gh pr create --base <base> --head <branch> --title <title> --body-file <body-file>
```

The branch passed to `--head` must already exist on its GitHub remote; this flag
skips the CLI's automatic pushing and forking prompts.

Report the PR URL.
