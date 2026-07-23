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

- `mcp-habitus-postgres`
- `mcp-habitus-api`

These assume `habitus` is a sibling folder (`../habitus/...`).

