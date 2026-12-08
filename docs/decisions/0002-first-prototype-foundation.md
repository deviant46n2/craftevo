# ADR 0002 — First prototype foundation

- Status: accepted for Prototype 01
- Date: 2026-12-07

## Context

CraftEvo needs to reach a visible, playable Minecraft character quickly. The initial world is owner-prepared, so first-day survival automation is not the first milestone. We need reliable access to the Minecraft world, player/entity observations, chat, and basic navigation without committing to a large agent framework before its internals are understood.

## Decision

Use:

- Mineflayer 4.39.0 for the Minecraft Java client and game interaction API.
- mineflayer-pathfinder 2.4.5 for initial navigation.
- Node.js 22+ with native ES modules.
- dotenv for local-only configuration.
- Node's built-in test runner for deterministic unit tests.

Keep the initial command interpreter deterministic and owner-allowlisted. Do not connect an LLM yet. The first prototype exposes only a small, verifiable action surface: status, come, follow, stop, and help.

Navigation is configured to avoid autonomous digging, block placement, one-block towers, and parkour. A low-health event cancels pathfinding. Reconnection uses capped exponential backoff.

## Why not adopt a full AI-agent framework immediately?

The project requires local inference, persistent character identity, autonomous goals, robust action validation, and research-driven construction. Existing agent projects are useful sources of ideas, but adopting one before auditing its code, licensing, maintenance, compatibility, and execution model risks inheriting unsafe or unnecessary behavior.

A small Mineflayer prototype gets the visible character and real-server feedback loop working first. We can revisit or incorporate an agent framework after the first integration test.

## Known trade-offs

- The published mineflayer-pathfinder npm package is version 2.4.5, released in 2023; upstream development contains newer fixes. We pin the published package for a reproducible first pass and explicitly validate movement in a real test world. We do not treat a pathfinder goal being set as proof that the bot arrived.
- The prototype has no LLM, persistent memory, independent goals, autonomous survival loop, or building.
- Owner-name allowlisting is a convenience control, not strong authentication on an offline-mode server. Keep offline-mode testing bound to loopback only.

## Revisit when

- Real-server testing reveals pathfinder defects that block the first demonstration.
- A candidate framework passes a source/security/maintenance audit and demonstrably accelerates the roadmap without compromising local-first operation or safe action validation.
- The project adds local model planning and needs a formal task/action boundary.
