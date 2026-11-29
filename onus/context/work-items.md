# Tracker protocols

## Configuration

Run `node <plugin-root>/scripts/config.js` from the consumer repository. It prints
`{ source, path, config, error }`. `.onus/config.json` wins; a legacy `onus` or
`workItem` section of `.claude/config.json` is read only when that file is absent.
An invalid new config must not silently fall back to legacy settings.

Use project-specific types, required fields, authorization and state transitions.
The plugin does not define what "done" means or when to publish an update.

## GitHub

Use the authenticated GitHub CLI for the configured repository:

```bash
gh issue view <id> --json number,title,body,state,labels,assignees
gh issue create --title <title> --body-file <file>
gh issue edit <id> --title <title> --body-file <file>
gh issue comment <id> --body-file <file>
gh issue close <id> --reason completed
gh issue close <id> --reason 'not planned'
gh issue reopen <id>
```

## JIRA

The base is `https://{host}/rest/api/3`; use the configured authenticated transport
(`Authorization: Basic {JIRA_TOKEN}` with the existing token convention).

| Action | Method and path | Body |
| --- | --- | --- |
| Fetch | GET `/issue/{key}` | none |
| Create | POST `/issue` | `fields.project.key`, `fields.summary`, `fields.issuetype.name`, and ADF `fields.description` |
| Edit | PUT `/issue/{key}` | `fields` object |
| Comment | POST `/issue/{key}/comment` | ADF `body` |
| Available transitions | GET `/issue/{key}/transitions` | none |
| Transition | POST `/issue/{key}/transitions` | `{"transition":{"id":"<discovered-id>"}}` |

Transition IDs are project-specific. Fetch them rather than assuming an example
ID. JIRA v3 rich text uses Atlassian Document Format, not a plain Markdown string.

## Azure DevOps

The base is `https://dev.azure.com/{org}/{project}/_apis/wit`; use the configured
authenticated transport (`Authorization: Basic {AZURE_DEVOPS_TOKEN}` under the
existing token convention).

| Action | Method and path |
| --- | --- |
| Fetch | GET `/workitems/{id}?api-version=7.0` |
| Create | POST `/workitems/$<configured-type>?api-version=7.0` |
| Edit/state | PATCH `/workitems/{id}?api-version=7.0` |
| Comment | POST `/workitems/{id}/comments?api-version=7.0-preview.3` |

Create/edit use `Content-Type: application/json-patch+json` and JSON Patch
operations, such as `{"op":"add","path":"/fields/System.Title","value":"..."}`.
Comments use a JSON `text` field. State names and mandatory fields depend on the
work-item type and project. Bug descriptions may be in
`Microsoft.VSTS.TCM.ReproSteps` rather than `System.Description`.

## Existing local cache

The issue hook reads `~/.claude/onus/work-item-cache.json`, with entries under
`items["<platform>:<key>"]`. An item has `key`, `platform`, `title`, `description`,
`status`, `type`, `labels`, `url`, optional `acceptanceCriteria`, and numeric
`cachedAt` (epoch milliseconds). Entries older than an hour are marked stale.
Cached and placeholder entries are not fresh tracker responses. Fetching via a
CLI does not populate this file automatically. When updating the optional cache,
preserve entries belonging to other work items.
