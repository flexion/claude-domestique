# Stilus — prose clarity and fresh-reader perception

`deslop` is a brief reminder that agents can produce unnecessarily ornate,
AI-sounding prose. Editing choices follow the request, audience, and project style.

`review` tests what a fresh reader extracts from prose without receiving the
author's intended point. A parent cannot reproduce that condition by rereading
text after seeing the intended meaning.

The internal `review-summary` runs through native `Agent` or `spawn_agent` with a
restricted payload and an isolation attestation. A failed or unavailable fresh
pass is reported as unavailable, never replaced by a same-context read.

See [the retained protocol](context/reviewing.md) for fresh-reader testing.
