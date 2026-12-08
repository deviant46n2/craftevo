# Prototype 01 — A Character in the World

## Scope

A visible, controllable Minecraft Java player. The prototype uses deterministic commands and deliberately does not claim to be an autonomous AI yet.

Capabilities:
- Join a Java server with offline or Microsoft authentication.
- Greet players after spawning.
- Accept a small command vocabulary from one configured owner.
- Follow the owner, walk to the owner, stop, and report status.
- Reconnect with capped exponential backoff.
- Disable autonomous digging, scaffolding placement, towering, and parkour.
- Cancel movement when health is critically low or the bot dies.

There is no LLM, persistent memory, autonomous goal system, inventory management, construction, or tutorial research yet.

## Requirements

- Node.js 22 or newer.
- A Java runtime compatible with the selected Paper release.
- A dedicated test world. CraftEvo includes a local Paper server helper; see [Local server setup](LOCAL-SERVER.md).
- The bundled server is offline-mode and must remain bound to loopback. Never expose it to a LAN or the public internet.

## Install and run

1. Install dependencies: `npm install`.
2. Set up the local server: `npm run server:setup`. Review https://www.minecraft.net/eula and type `YES` only if you personally agree.
3. Start the server in terminal one: `npm run server:start`.
4. In terminal two, create configuration: `cp .env.example .env`.
5. Set `OWNER_USERNAME` to your exact Java in-game username.
6. Run `npm test`, then `npm start`.

The default bot settings target `127.0.0.1:25565` and use offline authentication. For a separately managed online-mode server, configure Microsoft authentication and the correct host/port.

## In-game commands

Only the exact configured `OWNER_USERNAME` may issue commands.

| Chat message | Result |
| --- | --- |
| `!help` | Show commands |
| `!status` | Report position, health, food, nearby players, and loaded-area villager count |
| `!come` / `come here` | Walk to the owner if visible |
| `!follow` / `follow me` | Follow the owner |
| `!stop` / `stay` | Stop navigation |

Arbitrary chat and natural-language building requests are ignored.

## Acceptance checklist

- [ ] Bot connects and appears as a visible player.
- [ ] Bot greets the world after spawning.
- [ ] Owner's `!status` receives a response.
- [ ] Owner's `!come` makes the bot pathfind to the owner.
- [ ] Owner's `!follow` makes the bot follow while the owner moves.
- [ ] Owner's `!stop` halts navigation.
- [ ] A different player cannot issue control commands.
- [ ] Disconnecting the bot causes a bounded reconnect attempt.
- [ ] Low health and death cancel movement.
- [ ] `npm test` passes.
- [ ] Record tested Minecraft/server/Node versions and observed results.

## Known limitations

- Commands are deterministic aliases, not free-form language understanding.
- There is no autonomous survival loop; the bot can still be harmed while idle or following.
- Pathfinding goals are not proof of arrival; watch the bot in the test world.
- Villager count covers loaded entities only.
- The published `mineflayer-pathfinder` npm release is older than upstream development. The pinned package must be validated in a real world.

## Safety

Use a disposable test world and back it up before experiments. Do not grant the bot operator privileges. Never commit `.env`, authentication tokens, credentials, or private server details. Offline-mode usernames are not authenticated; keep the bundled server loopback-only.
