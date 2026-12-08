# CraftEvo Roadmap

This roadmap is intentionally outcome-driven. The first objective is a playable character, not a complete autonomous Minecraft civilization.

## M0 — Foundation selection

- Audit candidate Minecraft agent projects and libraries.
- Check licenses, recent maintenance, supported Minecraft versions, local inference support, architecture, security posture, and extension points.
- Select a foundation or a minimal combination of components.
- Pin a reproducible Minecraft/server/runtime compatibility target.

**Exit criteria:** documented foundation decision with evidence and a runnable development plan.

## M1 — A character in the world

- Connect to a dedicated local Java server.
- Spawn a visible player character with a chosen username.
- Observe nearby players, entities, blocks, and basic inventory state.
- Communicate through in-game chat.
- Follow the owner and execute a few deterministic actions.
- Reconnect safely after a dropped connection.

**Demonstration:** owner joins the prepared world, sees the bot, talks to it, asks it to follow, and observes it complete a basic task.

## M2 — Local brain and task control

- Connect a local model through a replaceable inference adapter.
- Interpret natural-language instructions.
- Add task planning, status reporting, pause, resume, and cancellation.
- Keep model reasoning separate from validated game actions.
- Add owner authentication for privileged commands.

**Demonstration:** owner gives a multi-step but bounded task in chat; bot plans, executes, and reports verified results.

## M3 — Character and autonomy

- Define stable character identity and personality.
- Store persistent memories and task checkpoints.
- Maintain autonomous goals and routines.
- Allow owner instructions to temporarily take priority.
- Resume sensibly after restart.

**Demonstration:** bot pursues a self-selected useful goal, remembers relevant events, and can explain its intentions.

## M4 — Base operations and construction

- Trading and villager interaction.
- Inventory and storage management.
- Resource gathering and replenishment.
- Validated blueprint representation and construction executor.
- Placement checks, recovery, and post-build verification.

**Demonstration:** bot expands a prepared trading hall or builds a known-good small structure from a blueprint.

## M5 — Research-driven projects

- Research written guides, video descriptions/transcripts, schematics, and version-specific mechanics.
- Compare designs against explicit criteria.
- Convert sources into structured blueprints and material lists.
- Identify uncertainty rather than invent missing construction details.
- Adapt, build, test, and retain source attribution and lessons.

**Demonstration:** bot researches a known farm design, prepares a plan, builds it, and verifies its operation.

## M6 — Long-horizon progression

- Broader exploration and resource planning.
- More complex farms and infrastructure.
- Nether and End preparation/progression.
- Skill improvement through tested reusable skills.
- Stronger long-term planning and recovery.

**Exit criteria:** defined later, based on observed reliability rather than promises of unrestricted autonomy.

## Initial prepared-world assumptions

The first test world may be provisioned by the owner with:

- A secure base and food.
- Beds and safe working areas.
- Villagers, workstations, and a starter trading hall.
- Storage and starter materials.
- Space for expansion.

This is an intentional development shortcut. The bot should eventually be able to maintain and expand the infrastructure itself.
