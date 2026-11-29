---
name: create
description: Use when creating an issue or work item on the tracker configured by Onus.
argument-hint: "[title]"
---

# Onus create

Paths below are relative to this skill directory. Run
`node <plugin-root>/scripts/config.js` (`<plugin-root>` is `../..`) from the
consumer repository; use the resolved configuration, not inferred tracker settings.

Resolve the project configuration and use the configured platform's create
operation in `../../context/work-items.md`. Use the supplied content and the
project's required fields and work-item types. JIRA descriptions use ADF; Azure
creation uses JSON Patch. Read back the resulting item and report its ID/URL.
If a submission has an ambiguous outcome, look for the item before retrying.
