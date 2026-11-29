---
name: review
description: Use when testing what a fresh reader extracts from prose without seeing the author's intended point.
---

# Blind reader-perception test

Run the fresh-reader protocol in `../../context/reviewing.md`, relative to this
skill. Use `Agent` or `spawn_agent` for the blind `review-summary` pass.
The intended point and prior findings are parent-only material. Generate a new
UUID v4 request ID and a new UUID v4 isolation canary; never send the canary.

Validate the attestation before reading or using the summary. If the fresh pass
or its isolation is unavailable, report `AI perception: UNAVAILABLE`.
Never fall back to the current context. This skill performs no graded correctness
or voice passes, edits, or iterative rewrite loop.
