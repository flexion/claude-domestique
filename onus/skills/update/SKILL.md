---
name: update
description: Use when changing fields, comments, assignment, or state on a work item configured by Onus.
argument-hint: "<issue-number> [action]"
---

# Onus update

Paths below are relative to this skill directory. Run
`node <plugin-root>/scripts/config.js` (`<plugin-root>` is `../..`) from the
consumer repository; use the resolved configuration, not inferred tracker settings.

Resolve the project configuration and use the platform operation in
`../../context/work-items.md`. Read the current item before changing it. For
JIRA state changes, discover the available transition ID. For Azure, use the
project/type's actual state names and JSON Patch fields. Read back the affected
fields or comment to verify the update.
