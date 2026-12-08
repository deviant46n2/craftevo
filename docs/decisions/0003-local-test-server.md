# ADR 0003 — Bundled local test server

- Status: accepted for the development workflow
- Date: 2026-12-07

## Context

Prototype 01 needs a dedicated Java server, but requiring manual server acquisition and configuration delays the first in-game demonstration.

## Decision

Provide a Node helper that downloads the latest stable Paper build (or a version selected with `PAPER_VERSION`) into the Git-ignored `server/` directory. It creates a fresh world and a loopback-only offline-mode configuration. The helper checks the loopback binding and disabled RCON/query settings before every start.

The installer displays the Minecraft EULA and requires the owner to type `YES` before recording acceptance. It never accepts the EULA on the owner's behalf and never edits a server directory outside CraftEvo.

## Trade-offs

- Paper is a performant, widely used Java server distribution compatible with Mineflayer's protocol client.
- The latest release may require a newer Java runtime; the helper reports launch errors rather than assuming a fixed version.
- Offline mode is convenient for a local bot identity but does not authenticate usernames. Loopback binding is mandatory.
- The helper creates a disposable test world; it is not a server migration or management tool.

## Revisit when

- A Minecraft version should be pinned as the project's default.
- Automated disposable-world integration tests are introduced.
- A profile manager for multiple local test worlds becomes necessary.
