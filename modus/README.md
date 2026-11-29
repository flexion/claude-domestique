# Modus — human work items

An optional, hook-free skill for drafting or refining enhancements (features),
bugs, and tasks for a human reader.

## Use

Invoke `modus:human-work-item` with the request, item text, file, or identifier.
The [skill](skills/human-work-item/SKILL.md) follows the project's types,
terminology, and templates. Without those, its brief suggested formats are:

| Type | Suggested content |
| --- | --- |
| Enhancement / feature | Desired change, who needs it and why, observable outcomes |
| Bug | Symptom, known steps/conditions, observed and expected behavior |
| Task | Work to do, scope, deliverable or completion condition |

Formats adapt to the available facts. Existing constraints, references and
criterion labels are preserved; unknowns remain explicit. The request and
project determine questions, review depth, and publication authority.

The skill drafts text; it supplies no additional authority for tracker writes or
implementation and prescribes no refinement sequence or required completion
artifact. There are no hooks.

## Migration

`human-work-item` now offers neutral fallback formats rather than a fixed
findings/clarification/rewrite procedure. Project-specific refinement policies
remain with the project. The former `agent-work-item` skill remains retired.
Claude and Codex share the same skill source. Historical research under
`docs/research/` remains available and is not required reading.
