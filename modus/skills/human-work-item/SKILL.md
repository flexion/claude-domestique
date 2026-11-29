---
name: human-work-item
description: >-
  Use when asked to draft or refine an enhancement (feature), bug, or task
  for a human reader.
argument-hint: "[work item text, file path, or issue id]"
---

# Human work item

Use the project's work-item types, terminology, and templates first. Otherwise,
these are suggested brief formats; adapt them to the request and available facts.
Retain a supplied type; flag a mismatch rather than silently reclassifying it.
Use plain, neutral prose. Preserve supplied facts, agreed constraints, references,
and existing criterion labels. Keep unknowns explicit instead of inventing details;
do not silently include or exclude work whose scope is undecided.

## Enhancement / feature

```text
Title: <desired change>
Need: <who needs what and why>
Done when: <observable outcomes or acceptance criteria>
```

## Bug

```text
Title: <specific symptom>
Steps: <known reproduction steps and relevant conditions>
Observed: <reported or verified behavior>
Expected: <intended behavior>
```

## Task

```text
Title: <work to do>
Scope: <what is included>
Done when: <deliverable or checkable completion condition>
```

Add context, evidence, environment, constraints, or open questions where useful;
omit unused format sections. Questions and review depth follow the request and project.
This skill drafts text. Tracker creation/updates and implementation follow the
request's authorization and project rules.
