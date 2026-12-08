# Claude agents for the factory line

Three Claude managed agents, one shared environment. Create them in the Claude Console,
then give the IDs to the Port stage config (`executor_settings.agent_id` / `environment_id`).

| Agent | Port stage | System prompt | Skills (from `.claude/skills/`) | MCP servers |
|---|---|---|---|---|
| `shop-spec` | Spec | `agents/shop-spec.md` | `write-spec` | Port MCP |
| `shop-builder` | Build | `agents/shop-builder.md` | `shop-conventions` | Port MCP, GitHub |
| `shop-tester` | Test | `agents/shop-tester.md` | `run-and-verify` | Port MCP |

## Environment (create once, shared by all three)

- Node 20+ and npm available
- Repo mounted: `https://github.com/aaron-port/factory-demo` (the Port stage also passes it via
  `session.resources` as a `github_repository`)
- Network access to npm and github.com

## Auth

- **Port MCP:** the stage sets `execution_identity` to a Port service account. Without it, add a
  vault with Port MCP credentials to the session.
- **GitHub:** the stage sets `git_access_token` to the NAME of a Port org secret holding a GitHub
  token (never the token itself).

## After creating

Write the IDs into `agents/ids.md` (not secrets, safe to commit):

```
shop-spec:    agent_id=...
shop-builder: agent_id=...
shop-tester:  agent_id=...
environment_id=...
```

## Contract for every agent

Each try must end by reporting through Port MCP `report_work_item` with an outcome and the
artifacts the stage expects. A run that ends without a report is not a success.
