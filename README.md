# Claude Domestique

Plugins for Claude Code and Codex that supply concrete integrations, persistent
state, and specialized reference material. Ordinary planning, debugging, code
review, writing, Git use, and deciding when work is finished belong to the agent
and the consuming project.

| Plugin | Retained capability |
| --- | --- |
| [memento](memento/README.md) | Resolve and maintain optional persistent session records |
| [mantra](mantra/README.md) | On-demand troubleshooting entry point and silent resource observations |
| [onus](onus/README.md) | Commit/PR conventions and configured GitHub/JIRA/Azure work-item integrations |
| [agent-artifex](agent-artifex/README.md) | Research-backed AI-service design and evaluation references |
| [comitatus](comitatus/README.md) | Herdr transport, workspaces, agent mail, Teams integration |
| [stilus](stilus/README.md) | Test prose with a genuinely fresh reader |
| [modus](modus/README.md) | Optional enhancement, bug, and task drafting/refinement |
| [vernaculus](vernaculus/README.md) | Delegate to a configured local model |

## Installation

Add the marketplace using your host, then install only the plugins you need:

```bash
# Claude Code
/plugin marketplace add flexion/claude-domestique
/plugin install onus@claude-domestique

# Codex
codex plugin marketplace add flexion/claude-domestique
codex plugin add onus@claude-domestique
```

Codex requires explicit trust for hook-enabled plugins. Skills remain usable
without hooks. Supported host/runtime requirements and validation commands are in
[AGENTS.md](AGENTS.md); each plugin documents its own prerequisites.

## Skills

| Plugin | Public skills |
| --- | --- |
| memento | `session` |
| mantra | `troubleshoot` |
| onus | `commit`, `pr`, `init`, `fetch`, `create`, `update`, `close` |
| agent-artifex | `design`, `implement` |
| comitatus | `herdr`, `herd-setup`, `mail`, `teams` |
| stilus | `review` (fresh reader), with internal `review-summary` |
| modus | `human-work-item` |
| vernaculus | `delegate-to-local-model` |

Commit and PR skills defer to project conventions; troubleshooting delegates to
the agent's judgment. Hooks no longer inject behavioral coaching, generic project
rules, periodic reflection, or reminders to update records. Memento reports
existing session locations; Onus reports changed issue context; Mantra writes
measurement snapshots without model-facing output. Comitatus retains its
transport and configured mail participation behavior.

## Migrating from the judgment-guidance plugins

This is a breaking prune of the public skill surface. See
[the migration notes](docs/judgment-pruning.md) for the removed commands and the
retained integrations. Modus retains only the shorter, optional
[human-work-item skill](modus/README.md); its agent-completion skill stays retired.
Remove references to retired skills in consuming
projects and uninstall old cached plugins where appropriate. Project-specific
testing, authorization, release, and delivery requirements remain project policy.

## Development

```bash
npm run install:all
npm run build
npm test
npm run validate:plugins
```

Shared JavaScript is bundled into Memento and Onus. Skill sources live once under
each plugin's `skills/`, with host manifests beside them. Source edits do not
change already installed plugin caches. Use `scripts/bump-version.js` to version
affected plugins and validate the packaged host manifests before release.
