---
name: close
description: Use when closing or resolving an issue through the tracker configured by Onus.
argument-hint: "<issue-number> [reason]"
---

# Onus close

Paths below are relative to this skill directory. Run
`node <plugin-root>/scripts/config.js` (`<plugin-root>` is `../..`) from the
consumer repository; use the resolved configuration, not inferred tracker settings.

Resolve the project configuration and use the platform state operation in
`../../context/work-items.md`. Use the project's actual completion state and the
requested reason; the plugin defines no automatic branch/PR-to-state mapping.
For JIRA, discover the transition. For Azure, use the type-specific state.
Read back the result. Closure does not authorize a Git merge or deployment.
