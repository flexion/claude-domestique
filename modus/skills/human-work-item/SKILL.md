---
name: human-work-item
description: >-
  Use when refining an existing ticket, story, or bug for a human reader,
  resolving contradictory requirements, or clarifying acceptance criteria.
argument-hint: [work item text, file path, or issue id]
---

# Refine a human work item

Turn one existing item into a readable agreement about what is wanted. Work from
its title, description, criteria, relevant comments, and available evidence.
Produce a draft; implementation, filing, tracker updates, and commits are separate.

## Findings before rewriting

Check these together; no prescribed number or order of reading passes:
- Goal and problem: what outcome is wanted, why, and why now?
- Missing requirements: what must keep working, exclusions, failure behavior,
  needed thresholds, and terms the next reader would not understand.
- Logic and conflict: incompatible claims, impossible orderings, undefined cases.
- Scope: distinguish required behavior from incidental implementation choices.

State each material finding with its location and the specific defect. Keep one
question or decision per finding. Resolve what the evidence already settles.
An unresolved contradiction, conflict, or missing goal blocks a settled rewrite.
Record other gaps with an owner and what would settle them; do not automatically
turn them into questions. Ask only when the answer changes the item materially.
If a factual correction changes what would be built, surface that scope decision.

## Resolve consequential ambiguity

For ambiguous wording, offer 2–4 mutually exclusive readings grounded in the text.
For something the item never defines, state what is missing and ask plainly;
do not invent candidate requirements for the human to choose from.
Prefer one blocking question at a time; combine related questions only when that
reduces the human's effort. Use prior answers rather than asking again.
Distinguish "not written down" from "not decided". A labelled assumption does
not settle an unresolved product decision. If the answer is unknown, name the
open question, its owner (or owner unknown), and the evidence or decision needed.
When an answer proposes a mechanism, clarify its intended behavior and whether
the mechanism is a required constraint. Preserve explicitly required constraints.

## Rewrite the agreement

Write the title, Problem, Goal, and labelled criteria (AC1, AC2, …), followed by
Open Questions. Use plain language the intended reader can understand.
Put every settled decision that changes interpretation into the item itself.
Do not leave the next reader to reconstruct a decision from the conversation.
Preserve established behavior, constraints, and scope; propose a split rather
than creating extra items or deciding priorities on the human's behalf.

For each criterion, take a case the item did not explicitly describe: can the
reader determine whether it meets the criterion without an unstated decision?
Describe observable outcomes. Define boundaries for words such as "usable" or
"faster" with appropriate evidence, thresholds, or examples. Neither a button's
presence nor an undefined approval establishes the behavior underneath it.
Record unresolved requirements as open questions, not as agreed criteria.

## Undefined goals and returned items

If the goal or meaning of success is undecided, produce an honest placeholder:
what is settled, what remains undecided, and who or what can resolve it. Do not
invent acceptance criteria or present the item as ready for implementation.
To unblock it, propose a reversible scope choice, distinguish motivation from
requirements, or suggest an observable measure. Let the human settle the choice.

If an item returns with named blockers, resolve those blockers and check the
changed text and its consequences. Reopen a broader assessment only when new
evidence warrants it; do not restart refinement merely to find more findings.

## Finish

Read the result without relying on the discussion. Check that criteria agree
without hidden assumptions. A reader should be able to identify the desired
outcome, what would satisfy it, what must keep working, what is excluded, and
which questions remain open and who owns them. Stop when that is supported.
Show the draft for review. Publication requires the applicable authorization;
this skill supplies no permission to edit a tracker, split items, or implement.
