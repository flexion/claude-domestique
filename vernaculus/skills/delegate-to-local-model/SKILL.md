---
name: delegate-to-local-model
description: Use when calling the Vernaculus MCP tools to generate or refine code with a configured local Ollama model.
---

# Local-model interface

The tools are `ollama_models`, `ollama_generate`, and `ollama_refine`. Call
`ollama_models` for live inventory and `default_model`; tags are mutable and a
general model and its coder sibling are different models.

Supply source paths through `files` instead of serializing the same files into
`inline_context`; the server reads them and includes their measured prompt cost.
Refinement uses the returned in-memory session handle and an explicit diagnosis.
The server does not execute or verify the generated code: `verified` is always
false. Verification strategy and whether to delegate belong to the caller.

## Reading the result

Every call returns structured content, so nothing needs parsing out of prose:

- `code` — the extracted fenced block, or `null` if there wasn't one
- `session` — pass to `ollama_refine`. **In-memory only**; lost when the server
  restarts, and then you start over with `ollama_generate`
- `truncated` — `true` means the draft is cut off at the `num_predict` ceiling.
  Raise it and retry; do not use a truncated draft
- `prompt_tokens` — authoritative, from the server. Compare against
  `budget.input_budget`
- `model_digest` — Ollama tags are mutable pointers, so a result without the
  digest is undated. Record it beside any measurement you keep

An over-budget prompt is **refused**, not silently trimmed. That is deliberate:
without it, Ollama keeps `C - max(floor((C-K)/2),1)` tokens, drops the middle,
and reports nothing — leaving a starved model indistinguishable from an
incapable one.

## Choosing a model

Call `ollama_models` first. `default_model` is resolved from live inventory and
prefers code-specialised tags; a hardcoded preference list went stale the moment
a better model was pulled. Note that a general-instruct tag and its `-coder`
sibling are different models — `qwen3:30b` is not `qwen3-coder:30b`.

## Measurements and examples

`references/front-loaded-contract-experiment.md` and
`references/local-model-delegation-findings.md` preserve the local experiments,
including models that needed an external diagnosis after test failures. These
are observations about those runs, not a mandatory review loop or a universal
ban on delegating particular kinds of work. `references/launch-surface.md`
documents the alternate peer-agent launcher.
