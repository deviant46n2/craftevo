# CraftEvo Development Standards

## Mission

Deliver a fun, locally running Minecraft AI character. Prioritize a working, observable game experience over speculative architecture.

## Roles

- Vision Officer / CEO: sets product direction and makes product-level decisions.
- Head of Development: owns technical research, architecture, implementation, testing, and delivery recommendations.

Do not repeatedly ask the Vision Officer to make routine engineering decisions. Escalate decisions only when they materially affect product direction, user experience, safety, cost, or irreversible project choices.

## Core rules

- Local-first. Do not introduce mandatory paid cloud inference or hosted services.
- Keep CraftEvo independent from other user projects.
- Prefer proven libraries and existing projects after auditing their source, maintenance, licensing, compatibility, and security.
- Do not choose a foundation based on README claims alone.
- Do not execute arbitrary model-generated code on the host.
- Model output is untrusted input. Validate every proposed game action against schemas, permissions, and current game state.
- Use deterministic code for movement primitives, inventory operations, crafting, combat safeguards, and construction execution wherever practical.
- Keep emergency survival reactions independent of slow model calls.
- Owner instructions take priority over autonomous goals, subject to immediate safety behavior.
- Never claim a task succeeded without observing and checking its result in Minecraft.
- Avoid destructive actions to worlds, saves, or user data. Use a dedicated test world and backups.
- Keep secrets, tokens, credentials, and private server details out of Git.

## Delivery approach

- Deliver small, playable increments.
- Each milestone must have a clear demonstration and acceptance criteria.
- Test against a dedicated local server and a reproducible world.
- Record tested Minecraft version, server type, Node version, model/provider, and dependency versions.
- Prefer automated tests for deterministic logic; use real-server integration tests for game behavior.
- Report known limitations and failed tests honestly.
- Do not add a desktop dashboard before the in-game character and core interaction loop are useful.

## Architecture direction

The intended separation is:

1. Minecraft integration and observations.
2. Deterministic action/skill layer.
3. Goal and task coordinator.
4. Local model inference adapter.
5. Character identity and personality.
6. Persistent memory.
7. Owner chat/control interface.
8. Safety and emergency response.

This is a direction, not permission to build all layers upfront. Implement only what the next playable milestone needs.

## Repository hygiene

- Keep main releasable.
- Use focused feature branches for substantial changes.
- Include tests and concise evidence with implementation changes.
- Document meaningful architecture decisions in docs/decisions/.
