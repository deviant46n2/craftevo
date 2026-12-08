# Prototype 01 — A Character in the World

## Scope

This is the first runnable CraftEvo prototype. It deliberately prioritizes a visible, controllable Minecraft character over LLM autonomy.

The bot can:

- Join a Minecraft Java server using offline or Microsoft authentication.
- Reconnect after an unexpected disconnect with capped exponential backoff.
- Greet players when it spawns.
- Accept a small command vocabulary from one configured owner.
- Follow the owner, walk to the owner, stop, and report basic status.
- Navigate without autonomously digging, placing blocks, towering, or parkouring.
- Stop pathfinding if its health drops to 6/20 or lower.

It does not yet use an LLM, persistent memory, autonomous goals, inventory manipulation, building, or tutorial research. Those are intentionally later milestones.

## Requirements

- Node.js 22 or newer.
- A dedicated Minecraft Java server reachable from this machine.
- A dedicated test world and a backup before testing.
- For \`MC_AUTH=offline\`, the server must itself be configured for offline-mode and should bind only to loopback. Never expose an offline-mode server to a LAN or the public internet.
- For an online-mode server, use \`MC_AUTH=microsoft\` and a legitimate Minecraft account for the bot.

## Install

\`\`\`bash
cp .env.example .env
\`\`\`

Edit \`.env\`:

- \`MC_HOST\`: server address (default \`127.0.0.1\`).
- \`MC_PORT\`: server port (default \`25565\`).
- \`MC_AUTH\`: \`offline\` or \`microsoft\`.
- \`BOT_USERNAME\`: visible in-game bot name.
- \`OWNER_USERNAME\`: exact Java username allowed to issue commands.

Then:

\`\`\`bash
npm install
npm test
npm start
\`\`\`

For Microsoft authentication, Mineflayer will print a device-login prompt on first launch. Complete it in the browser.

## In-game commands

Only the exact \`OWNER_USERNAME\` may control the bot.

| Chat message | Result |
| --- | --- |
| \`!help\` | Show commands |
| \`!status\` | Report position, health, food, nearby players, and loaded-area villager count |
| \`!come\` / \`come here\` | Walk to the owner if visible |
| \`!follow\` / \`follow me\` | Follow the owner |
| \`!stop\` / \`stay\` | Stop navigation |

This prototype intentionally ignores arbitrary chat and natural-language building requests.

## Acceptance checklist

- [ ] Bot connects to the dedicated test server and appears as a visible player.
- [ ] Bot greets the world after spawning.
- [ ] Owner's \`!status\` receives a response.
- [ ] Owner's \`!come\` makes the bot pathfind to the owner.
- [ ] Owner's \`!follow\` makes the bot follow while the owner moves.
- [ ] Owner's \`!stop\` halts navigation.
- [ ] A different player cannot issue control commands.
- [ ] Disconnecting the bot causes a bounded reconnect attempt.
- [ ] Low health cancels pathfinding.
- [ ] \`npm test\` passes.

Record the tested server version, server type, Node version, operating system, and test results before calling this prototype accepted.

## Known limitations

- No local model connection yet.
- Commands are deterministic aliases, not free-form language understanding.
- No autonomous survival loop; the bot can still be harmed while idle or following.
- Pathfinding is not a guarantee of arrival. Watch the bot in the test world and report obstacles or repeated failures.
- The published \`mineflayer-pathfinder\` npm release is older than its upstream development branch. This prototype pins the published 2.4.5 release and treats actual arrival as an integration test rather than assuming navigation succeeded.
- Villager count is a count of entities in currently loaded chunks, not a census of the entire world.

## Safety

Use a disposable, backed-up test world. Do not give the bot operator/admin privileges. Do not put authentication tokens or server credentials in Git. Keep offline-mode servers bound to loopback only.
