# CraftEvo Roadmap

This roadmap is outcome-driven. The first objective is a playable character, not a complete autonomous Minecraft civilization.

## M0 — Foundation selection (decision recorded)

- [x] Select Mineflayer as the interaction foundation.
- [x] Select mineflayer-pathfinder for initial navigation.
- [x] Keep the first prototype deterministic; defer local LLM integration until the game loop is proven.
- [x] Pin Node and dependency versions for reproducibility.
- [ ] Continue auditing agent frameworks for reusable ideas without inheriting their unsafe execution models.

**Decision:** see [ADR 0002 — First prototype foundation](decisions/0002-first-prototype-foundation.md).

## M1 — A character in the world (prototype implemented; integration validation pending)

- [x] Connect to a dedicated Java server using offline or Microsoft authentication.
- [x] Spawn a visible player character with a configurable username.
- [x] Greet players on spawn.
- [x] Accept a small owner-only command vocabulary.
- [x] Follow the owner, walk to the owner, stop, and report basic status.
- [x] Reconnect with capped exponential backoff.
- [x] Disable autonomous digging, placement, towering, and parkour in navigation.
- [x] Add a loopback-only local Paper server setup/start helper with explicit EULA acceptance.
- [x] Add automated CI for the Node test suite.
- [ ] Run unit tests and validate behavior on the owner's dedicated server.
- [ ] Record the tested Minecraft/server/runtime versions and real-server results.

**Demonstration:** owner joins the prepared world, sees the bot, talks to it, asks it to follow, and observes it stop and report status.

## M2 — Local brain and task control

- Connect a local model through a replaceable inference adapter.
- Interpret natural-language instructions.
- Add task planning, status reporting, pause, resume, and cancellation.
- Keep model reasoning separate from validated game actions.
- Keep owner authentication on privileged commands.

**Demonstration:** owner gives a bounded multi-step task in chat; bot plans, executes, and reports verified results.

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
