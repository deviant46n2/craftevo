# Local Minecraft test server

CraftEvo can install a private Paper server for development. It creates a separate disposable world under the ignored `server/` directory; it does not modify an existing server.

## Requirements

- Node.js 22+.
- A Java runtime compatible with the selected Paper release.
- Internet access for the one-time Paper download.
- Review and personally accept the Minecraft EULA.

## Install and start

From the repository root:

```bash
npm install
npm run server:setup
```

Setup downloads the latest stable Paper build. To pin a version, set `PAPER_VERSION` before running setup. It preserves an existing `server/paper.jar` and `server/server.properties`.

The installer prints https://www.minecraft.net/eula and asks you to type the exact word `YES` before recording acceptance. Read the EULA; declining leaves startup disabled.

Start the server in its own terminal:

```bash
npm run server:start
```

Keep that terminal open. The first start prepares the world. Type `stop` in the server console for a clean shutdown.

Join from Minecraft Java using address `127.0.0.1`, port `25565`, and the version in `server/PAPER-VERSION.txt`.

## Security

The generated configuration binds to `127.0.0.1`, uses offline mode, and disables RCON and query. The helper checks these settings before every start and refuses unsafe configurations.

Offline mode does not authenticate usernames. Someone with access to this computer may impersonate a player name. Never port-forward this server, bind it to a LAN address, or use it for a valuable world. Do not grant the bot operator privileges.

## Connect CraftEvo

In another terminal:

```bash
cp .env.example .env
```

Set `OWNER_USERNAME` to your exact Java in-game name. The defaults connect to `127.0.0.1:25565` using offline auth. Then run `npm test` and `npm start`.

## Troubleshooting

- **Java not found:** install Java and confirm `java -version` works.
- **Unsupported class version:** install the Java runtime required by the selected Paper build.
- **Port in use:** stop the other server or change the port in both `server/server.properties` and `.env`.
- **Version mismatch:** join using the version in `server/PAPER-VERSION.txt`.
