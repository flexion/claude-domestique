# Judgment-guidance pruning

The retained plugins provide integrations, storage resolution, specialized
technical evidence, or brief optional entry points. They do not prescribe a
general agent lifecycle.

## Removed skill entry points

| Plugin | Removed |
| --- | --- |
| mantra | `assess`, `make-rule`, `skeptic` |
| memento | `start`, `resume` |
| modus | `agent-work-item` |
| onus | `status`, `validate-criteria`, `work-item-handler` |
| agent-artifex | `assess`, `foundations`, `guide`, `learn` |
| stilus | `review-correctness`, `review-voice` |

There are 20 retained skills instead of 35. Use normal agent capabilities for
the removed workflows. Memento's `session` still locates/creates/updates records;
Onus still resolves tracker configuration and supports tracker operations;
Artifex retains the domain references behind `design` and `implement`.

Stilus `review` is now specifically a blind reader-perception test. The internal
`review-summary` receives a restricted payload in a fresh context; isolation
failure remains unavailable rather than a pass. Generic correctness, voice
grading, and edit loops have been removed. `deslop` remains as a brief reminder
that agents can produce unnecessarily ornate, AI-sounding language; editing
choices use the agent's judgment and project style.

## Commit, PR, and troubleshooting entry points

`onus:commit` and `onus:pr` remain available for existing callers. They defer to
project instructions, configuration and templates, and offer recommended fallback
formats plus ordinary Git/GitHub usage. They add no branch, session, testing,
completion, or approval checklist. Validation and authorization remain with the
request and project.

`mantra:troubleshoot` also remains available. Its body is one line: "Use your best
judgment for troubleshooting." It adds no investigation procedure or hook.

## Human work-item refinement

`modus:human-work-item` is an optional drafting/refinement entry point for
enhancements (features), bugs, and tasks. Project formats take precedence over
brief suggested defaults. Plain prose preserves known facts and explicit unknowns;
the request and project determine refinement questions and review depth. The old
fixed procedure is removed. The agent-completion skill stays retired; there are
no Modus hooks or required completion artifacts. Drafting grants no publication
authority.

## Hook changes

- All Mantra hooks, resource collection, metrics storage/reporting, statusline,
  behavior injection, reflection, and cadence files are removed. Only its
  troubleshooting skill remains.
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
`init --migrate` remains available. Remove any explicit host configuration for
retired Mantra hooks or its statusline script when upgrading; old measurement
files are left untouched.

Modified plugins receive major version bumps because entry points and defaults
changed. Old installed caches retain their old behavior until updated or removed;
the source checkout is not the active plugin installation.

Historical research and evaluation records are preserved as historical material,
not advertised as current commands. There is no replacement approval ladder,
completion artifact, or mandatory judgment checklist.
