# Claude agent and environment IDs
Created 2026-12-13 through the Port workflow `create_claude_agent` in the Port org that runs the
`idea_to_production` factory line (model: claude-sonnet-5-5, Port MCP on, agent toolset on,
GitHub MCP off, no skills attached yet). The environment is shared and already existed.

shop-spec:    agent_id=agent_01WzJ2eAb2NXcgsH5cehyCjM
shop-builder: agent_id=agent_01PwaZHuH88PGaf65JbW3pz6
environment (shop-dev): environment_id=env_01TY1iaZMnUGMsGst3FTN7Zc

The Test stage runs `.github/workflows/ci.yml` through the Port `test` workflow, so there is no
test agent.
