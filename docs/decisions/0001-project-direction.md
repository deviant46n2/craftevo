# Decision 0001: Project direction

- Status: Accepted
- Date: 2026-12-07

## Context

The project is a personal Minecraft AI companion, separate from the user's other software projects. The desired result is a visible in-game character with personality, persistent memory, independent goals, and natural-language collaboration.

The owner is comfortable preparing an initial Minecraft world to reduce early survival complexity. The starter environment may include a base, villagers, a trading hall, food, storage, and basic resources.

## Decision

Optimize for a fun, playable local experience. Begin with an established-world scenario rather than fresh-spawn survival.

The first deliverable is a visible character that joins a dedicated local Java server, communicates with the owner, observes its surroundings, follows, and performs a small set of reliable tasks.

Use existing Minecraft agent projects and libraries where appropriate, but audit them before selecting a foundation. Do not assume any one candidate is the final architecture.

## Product principles

- Local-first, with no mandatory paid cloud service.
- Character autonomy matters; the system must not become only a command-following chatbot.
- Owner commands outrank autonomous goals.
- Deterministic skills execute and verify game mechanics.
- The model handles interpretation, planning, and judgment.
- Emergency survival behavior remains responsive.
- Construction should progress from known blueprints to research-driven designs.
- The bot must verify outcomes in-world and preserve learned information.

## Consequences

The first milestone does not require a full personality engine, advanced memory, research pipeline, farm builder, or desktop dashboard. Those capabilities follow after the in-game connection and interaction loop is proven.
