# Modus — human work-item refinement

An optional, hook-free skill for turning one existing ticket into an agreement
a person can read and use. Install Modus only when this refinement workflow fits
your work. It is not a prerequisite for implementation or an agent lifecycle.

## Use

Install through the host's marketplace, then invoke `modus:human-work-item` with
the item text, file, or identifier. It examines the existing discussion, identifies
material findings, resolves consequential ambiguity, and drafts the Problem,
Goal, labelled acceptance criteria, and owned open questions.

The [skill](skills/human-work-item/SKILL.md) preserves the distinction between an
ambiguity and a missing decision, records nonblocking gaps, and handles undefined
goals as placeholders. An item returned with named blockers receives a focused
correction rather than a fresh refinement campaign. Explicit requirements remain
constraints; incidental implementation suggestions are clarified as such.

It performs no implementation, tracker writes, or commits. Publication is a
separate authorized action. There are no hooks, repeated reading passes, verdict
hierarchy, mandatory run records, or extra completion artifact.

## Migration and limits

Only `human-work-item` is restored. The former `agent-work-item` skill remains
retired. The same skill source is shared by the Claude and Codex manifests.
This revision keeps a preferred refinement contract; it does not establish a
measured improvement over an agent without the skill. Historical research under
`docs/research/` remains available and is not required reading for this skill.
