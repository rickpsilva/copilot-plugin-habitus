# Habitus Copilot Plugin

Copilot CLI plugin for developing Habitus (backend .NET, frontend React, PostgreSQL).

## Quick Start

```bash
cd /path/to/copilot-plugin-habitus
copilot plugin install .
copilot plugin list
```

In chat/CLI, verify loading:

```text
/agent
/skills list
```

### Plugin Cache and Refresh

Yes, installed plugins are cached. The CLI uses its cached copy, so reinstall from the local source after changing files:

```bash
copilot plugin install .
```

In VS Code, a plugin installed from a source has its own plugin inventory and cached installation. Use **Chat: Update Plugins** (or the update action in Agent Customizations) to refresh installed plugins, then start a new Copilot session. A directory registered with `chat.pluginLocations` is for live development; it reads the registered directory, so save changes and start a fresh session instead of reinstalling. The CLI and VS Code plugin inventories are separate: refresh a plugin in the same client and harness where it was installed.

## What This Plugin Loads

- `plugin.json` (manifest)
- `agents/` (custom agents)
- `skills/` (custom skills)

## VS Code Notes

- Install the local folder with **Chat: Install Plugin Source**, or register it with `chat.pluginLocations` while developing. Select the Copilot harness and use the cache instructions above after changes.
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

The plugin ships no MCP configuration. `Bug Hunter` uses `mcp-habitus-postgres` and `mcp-habitus-api`, which are defined in the Habitus repository's `.vscode/mcp.json`. Install that project's dependencies (`@modelcontextprotocol/sdk`) so the servers start; if they are unavailable, the tools are ignored.

Run `npm test` to check agent names, tool lists, and paths. This does not replace a live delegation test.

