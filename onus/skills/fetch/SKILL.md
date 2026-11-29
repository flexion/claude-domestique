---
name: fetch
description: Use when retrieving issue details from GitHub, JIRA, or Azure DevOps using Onus configuration.
argument-hint: "<issue-number>"
---

# Onus fetch

Paths below are relative to this skill directory. Run
`node <plugin-root>/scripts/config.js` (`<plugin-root>` is `../..`) from the
consumer repository; use the resolved configuration, not inferred tracker settings.

Resolve the project configuration and use the configured platform's fetch
operation in `../../context/work-items.md`. Read the title, description, type,
state, and relevant criteria/comments. Azure Bug text can live in ReproSteps.
Identify the response as live or cached. The local cache schema is documented in
the same reference; a CLI response is not automatically cached.
