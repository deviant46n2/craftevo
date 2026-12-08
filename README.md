# CraftEvo

A locally running Minecraft companion: an autonomous character with personality, persistent memory, independent goals, and the ability to collaborate with its owner on complex in-game projects.

## Project direction

CraftEvo is a personal, local-first Minecraft AI project. It is intended to be enjoyable to interact with and watch, not merely a benchmark-playing agent.

The initial world will be prepared with a safe base, villagers, a trading hall, food, storage, and starter resources. This lets development focus on autonomy, interaction, and useful projects rather than making first-day survival the initial milestone.

## Initial delivery target

A visible Minecraft character that can:

- Join a dedicated local Minecraft Java server.
- Recognize and communicate with its owner in game chat.
- Observe nearby players, entities, blocks, and relevant world state.
- Navigate reliably and follow basic instructions.
- Perform a small set of useful, verifiable tasks.

## Longer-term capabilities

- Local model inference with replaceable providers.
- Stable character identity, personality, and persistent memory.
- Independent goals and routines, with owner instructions taking priority.
- Resource gathering, trading, inventory management, and base maintenance.
- Reliable construction from validated blueprints.
- Research-driven projects: evaluate tutorials and designs, derive structured plans, build, test, and retain lessons.

## Engineering principles

1. Local-first; no required paid cloud service.
2. Deliver playable increments early.
3. Use deterministic, testable skills for game mechanics; use models for interpretation, planning, and judgment.
4. Verify outcomes in the world rather than trusting an agent's self-report.
5. Keep emergency survival behavior responsive even while a model is reasoning.
6. Treat external tutorials and generated plans as untrusted until validated.
7. Preserve owner control, with clear pause, stop, and intervention behavior.
8. Avoid unnecessary infrastructure and desktop UI until the in-game experience works.

## Status

Project initialized. Foundation selection and compatibility audit are the next engineering tasks.

See the roadmap in docs/ROADMAP.md and development standards in AGENTS.md.
