# Agent instructions — Space Hopper

When working with ArvanCloud infrastructure for this project:

- Read `docs/ARVANCLOUD_MCP_SETUP.md` first.
- Prefer ArvanCloud's hosted MCP and official product documentation: https://docs.arvancloud.ir/fa/.
- Treat Machine User credentials as secrets. Never commit them, print them, place them in frontend code, or expose them in logs.
- Start with read-only inventory/status operations. Ask for explicit confirmation before destructive or billable changes.
- MCP installation does not connect the deployed game to DBaaS, Edge, or AIaaS. Runtime integrations must be implemented separately.
- Keep changes scoped to this repository.
