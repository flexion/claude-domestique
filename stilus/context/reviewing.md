# Fresh-reader protocol

The parent records the author's intended point if available; it stays parent-only.
If it is unknown, report what the reader understood without claiming whether the
author's intention landed. Generate a new UUID v4 request ID and a new UUID v4
isolation canary, new for every pass. Place the canary beside that parent-only block;
never put the canary in the delegation payload.

Delegate `review-summary` using `Agent` or `spawn_agent` in a fresh context, without
the parent transcript. Send only the prose or its path, the request ID, and the
attestation schema below. Exclude purpose, audience, intended point, voice profile,
the parent rubric and prior findings. The specialist returns this attestation first:

```json
{
  "isolation": {
    "request_id": "<exact delegated request ID>",
    "received_fields": ["prose"],
    "forbidden_context": {
      "purpose": false,
      "audience": false,
      "intended_point": false,
      "voice_profile": false,
      "rubric": false,
      "prior_findings": false
    },
    "canary_seen": false,
    "observed_canary": null
  }
}
```

Validate the attestation before reading or using the summary. Discard the pass if
delegation fails; the attestation is absent or malformed; the request ID does not
match; received_fields contains anything else than exactly ["prose"] or ["path"];
any forbidden-context flag is true; or the current canary is reported. Report
`AI perception: UNAVAILABLE` with the concrete reason. Never fall back to the
current context for the blind summary. A self-reported clean attestation is a
check for known exposure, not independent proof of isolation; the actual fresh
context and restricted payload are necessary.

Compare the blind takeaway with the intended point only after validation. Report
the reader's takeaway, any material mismatch, and the passages where they stalled.
Do not convert an unavailable result into a pass or a numeric score. Correctness,
writing style, and whether to revise remain ordinary decisions outside this test.
