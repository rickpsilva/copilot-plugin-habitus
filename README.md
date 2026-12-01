# Habitus Copilot Plugin

Copilot CLI plugin for developing Habitus (backend .NET, frontend React, PostgreSQL).

## Quick Start

```bash
copilot plugin install ./copilot-plugin-habitus
copilot plugin list
```

In chat/CLI, verify loading:

```text
/agent
/skills list
```

After any plugin change, reinstall (components are cached):

```bash
copilot plugin install ./copilot-plugin-habitus
```

## What This Plugin Loads

- `plugin.json` (manifest)
- `agents/` (custom agents)
- `skills/` (custom skills)
- `.mcp.json` (MCP servers)

## VS Code Notes

- Install the local folder with **Chat: Install Plugin Source**, or register it with `chat.pluginLocations` while developing. Select the Copilot harness and start a fresh session after changes.
- Confirm the plugin and its agents are enabled in **Chat: Open Customizations**. Test a small, read-only delegation to `Requirements Architect` and inspect the subagent's tool activity.
- The orchestrator's `agents` allowlist applies to the Local harness only. Copilot uses native delegation and does not enforce that allowlist; the pipeline instructions still name the intended agents.
- Agents list `search/codebase`, `search/textSearch` and `search/listDirectory` instead of the `search` alias: the alias exposes `file_search`, which the model API rejects (`400 Invalid Value: 'tools' ... reserved namespace 'file_search'`).
- If a request fails with HTTP 400, inspect the exact provider error and selected model/tool inventory; agent discovery alone does not establish that the model accepts the advertised tools. Retry in a fresh session after updating the plugin, and include the error and harness/model when reporting a failure.
- `.github/copilot-instructions.md`, `.github/instructions/`, and `.github/prompts/` are VS Code customizations.
- Root-level `agents/` and `skills/` follow the official Copilot CLI plugin structure.
- If you only open the folder in VS Code (without plugin install), those root-level `agents/` and `skills/` may not auto-load by convention.

## Included Agents

- `Orchestrator`
- `Requirements Architect`
- `Fullstack Code Analyst`
- `Senior .NET Developer`
- `UX Frontend Designer`
- `Bug Hunter`

## MCP

`.mcp.json` configures:

- `plugin-mcp-habitus-postgres`
- `plugin-mcp-habitus-api`

These point to `~/workspace/habitus/tools/...` and require the corresponding environment variables. Check the MCP server controls and runtime tool names in the selected session; plugin hosts can qualify server names.

Run `npm test` to check agent names and configured MCP namespaces. This does not replace a live delegation test.

