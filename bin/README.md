# Launcher

`ohMyPi.mjs` selects a model and role from [profiles/profiles.yml](../profiles/profiles.yml), then starts installed OMP.

```sh
bun bin/ohMyPi.mjs -model=luna -type=backend
bun bin/ohMyPi.mjs -model=luna -type=backend --inspect
```

Run these examples from the setup root. If you create an `ohMyPi` executable link on your PATH, use that name instead.

## Prerequisites

- Bun and `omp` on PATH.
- The configured model provider and its private authentication.
- Skills, plugins, and MCP integrations selected by the profile.
- An OMP CLI that supports `--config`, `--skills`, `--only-mcp` and `--extension`.
  The launcher does not import OMP source files.

## Behavior

The launcher combines global and profile-specific skills and MCP names.
OMP loads all five [commands](../docs/COMMANDS.md) from `agent/commands/`
globally. The launcher checks `global.commands` against this folder before launch.
Additional Markdown commands need no profile entry.

Each launch uses temporary settings and a status extension. The launcher removes these temporary files on exit. Plain `omp` does not apply this launcher's role filtering.
`--inspect` prints the plan and lists command files without starting OMP.
It does not check installed skills, MCP connections or provider access.
`--cwd` selects the project; `--config` adds a settings overlay. Use `--` before a prompt that resembles an option.

Browser relay is enabled by default and may operate your signed-in Chrome session.
Set `PI_BROWSER_RELAY=0 ohMyPi ...` to disable it for a launch. This is separate
from skill and MCP filtering.

## Limits

Filtering is not a security sandbox. Built-in, project and plugin commands remain
available. Restart after adding resources or changing projects.

Explicit extension, profile, and skill overrides are rejected; use plain `omp` for those. See [the profile guide](../profiles/README.md) for selections and precedence.
