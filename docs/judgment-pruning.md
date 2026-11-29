# Judgment-guidance pruning

The retained plugins provide integrations, storage resolution, measurement, or
specialized technical evidence. They do not prescribe a general agent lifecycle.

## Removed skill entry points

| Plugin | Removed |
| --- | --- |
| mantra | `assess`, `make-rule`, `skeptic`, `troubleshoot` |
| memento | `start`, `resume` |
| modus | `agent-work-item` |
| onus | `commit`, `pr`, `status`, `validate-criteria`, `work-item-handler` |
| agent-artifex | `assess`, `foundations`, `guide`, `learn` |
| stilus | `deslop`, `review-correctness`, `review-voice` |

There are 16 retained skills instead of 35. Use normal agent capabilities for
the removed workflows. Memento's `session` still locates/creates/updates records;
Onus still resolves tracker configuration and supports tracker operations;
Artifex retains the domain references behind `design` and `implement`.

Stilus `review` is now specifically a blind reader-perception test. The internal
`review-summary` receives a restricted payload in a fresh context; isolation
failure remains unavailable rather than a pass. Generic correctness, voice
grading, and edit loops have been removed.

## Human work-item refinement

`modus:human-work-item` is restored as an optional 79-line refinement skill.
It preserves findings before rewriting, owned nonblocking gaps, consequential
clarification, placeholders, and focused handling of returned blockers. The
agent-completion skill remains retired. Modus ships no hooks and requires no run
records or completion artifact. Its draft does not authorize publication.

## Hook changes

- Mantra's behavior hook, five-minute reflection, cadence files, and injected
  resource commentary are removed. Silent resource acquisition remains.
- Memento's checkpoint hook and automatic session creation are removed. Startup
  locates existing sessions; unchanged prompts inject nothing. Branch changes
  invalidate the prior location. Existing and legacy records remain readable.
- Onus and Memento no longer load rules from their plugin directories through
  the shared hook. Onus emits changed issue/configuration observations without
  staged-change or commit-format reminders. Neither defines a project's lifecycle.
- Comitatus communication and Vernaculus local-model integration are preserved.
  Prescribed naming, project topology, and generic review-loop advice were removed
  from their skills; the integration protocols and measured references remain.

## Consumer migration

Remove retired skill invocations from project instructions and automation. Keep
the project's substantive safeguards and commands. Session files need no mass
migration. Existing Onus legacy configuration is still supported by the resolver;
`init --migrate` remains available.

Modified plugins receive major version bumps because entry points and defaults
changed. Old installed caches retain their old behavior until updated or removed;
the source checkout is not the active plugin installation.

Historical research and evaluation records are preserved as historical material,
not advertised as current commands. There is no replacement approval ladder,
completion artifact, or mandatory judgment checklist.
