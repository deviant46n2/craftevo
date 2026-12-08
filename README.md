# CraftEvo

A locally running Minecraft companion: an autonomous character with personality, persistent memory, independent goals, and the ability to collaborate with its owner on complex in-game projects.

CraftEvo is a personal, public, local-first project. It is intended to be enjoyable to interact with and watch, not merely a benchmark-playing agent.

## Current prototype: 0.1 — A Character in the World

The first playable increment is implemented on the `prototype/first-playable-character` branch.

It provides a visible Mineflayer player that can join a Java server, greet the owner, follow or walk to the owner, stop, report basic status, and reconnect after disconnects. Only the configured owner username can issue commands. Navigation is configured not to dig, place blocks, tower, or parkour.

This is intentionally a deterministic first slice. **There is no LLM, autonomous goal system, persistent memory, building, or tutorial research in this prototype yet.**

## Quick start

Requirements: Node.js 22+ and a compatible Java runtime. CraftEvo can provision its own private local test server.

```bash
git clone https://github.com/deviant46n2/craftevo.git
cd craftevo
git switch prototype/local-server-bootstrap
npm install
npm run server:setup
```

The setup downloads Paper, creates a new loopback-only world, and asks you to review and explicitly accept the Minecraft EULA. Start it in a dedicated terminal with `npm run server:start`. See [Local server setup](docs/LOCAL-SERVER.md).

Then create your local bot configuration:

```bash
cp .env.example .env
```

Edit `.env` and set at least:

- `MC_HOST` and `MC_PORT` for the test server.
- `MC_AUTH=offline` only if the server is configured for offline mode and bound to loopback; otherwise use `MC_AUTH=microsoft`.
- `BOT_USERNAME` for the visible character name.
- `OWNER_USERNAME` to your exact Java in-game username.

In a second terminal, run:

```bash
npm test
npm start
```

With Microsoft authentication, follow the device-login prompt printed in the terminal.

## In-game commands

- `!help` — show commands.
- `!status` — report position, health, food, nearby players, and villagers in loaded chunks.
- `!come` / `come here` — walk to the owner.
- `!follow` / `follow me` — follow the owner.
- `!stop` / `stay` — stop moving.

Only the configured owner username is authorized. Other players' messages are ignored.

See [Prototype 01 setup and acceptance checklist](docs/PROTOTYPE-01.md) for details and limitations.

## Project direction

The initial world will be prepared with a safe base, villagers, a trading hall, food, storage, and starter resources. This lets development focus on autonomy, interaction, and useful projects rather than making first-day survival the initial milestone.

Longer-term capabilities include local model inference, personality, persistent memory, independent goals, resource gathering, trading, reliable construction from validated blueprints, and research-driven projects such as farms researched from tutorials.

## Engineering principles

1. Local-first; no required paid cloud service.
2. Deliver playable increments early.
3. Use deterministic, testable skills for game mechanics; use models for interpretation, planning, and judgment.
4. Verify outcomes in the world rather than trusting an agent's self-report.
5. Keep emergency survival behavior responsive even while a model is reasoning.
6. Treat external tutorials and generated plans as untrusted until validated.
7. Preserve owner control, with clear pause, stop, and intervention behavior.
8. Avoid unnecessary infrastructure and desktop UI until the in-game experience works.

## Safety

Use a dedicated, backed-up test world. Never expose an offline-mode server to a LAN or the public internet. Do not commit `.env`, authentication tokens, credentials, or private server details. Do not grant the bot operator/admin privileges.

See [AGENTS.md](AGENTS.md) for development standards and [docs/ROADMAP.md](docs/ROADMAP.md) for the delivery plan.
