import mineflayer from 'mineflayer';
import { pathfinder, Movements, goals } from 'mineflayer-pathfinder';
import { config } from './config.js';
import { parseOwnerCommand } from './commands.js';

let activeBot = null;
let reconnectTimer = null;
let reconnectDelay = config.reconnectMinMs;
let shuttingDown = false;

const ownerKey = config.ownerUsername.toLowerCase();

function log(message, details = '') {
  console.log('[' + new Date().toISOString() + '] ' + message + (details ? ' ' + details : ''));
}

function isOwner(username) {
  return String(username).toLowerCase() === ownerKey;
}

function sendChat(bot, message) {
  if (!bot || !bot.entity) return;
  bot.chat(message.slice(0, 240));
}

function describeStatus(bot) {
  const p = bot.entity?.position;
  const position = p
    ? 'x ' + p.x.toFixed(1) + ', y ' + p.y.toFixed(1) + ', z ' + p.z.toFixed(1)
    : 'position unavailable';
  const nearbyPlayers = Object.values(bot.players)
    .filter(player => player.entity && player.username !== bot.username)
    .map(player => player.username);
  const nearbyVillagers = Object.values(bot.entities)
    .filter(entity => entity.name === 'villager').length;

  return 'I am here. ' + position + '. Health ' + Math.round(bot.health) + '/20, food ' +
    Math.round(bot.food) + '/20. Nearby players: ' + (nearbyPlayers.join(', ') || 'none') +
    '. Villagers in loaded area: ' + nearbyVillagers + '.';
}

function handleOwnerCommand(bot, username, command) {
  const owner = bot.players[username]?.entity;

  if (['come', 'follow'].includes(command) && bot.health <= 6) {
    sendChat(bot, 'I am too hurt to move safely. I need to recover first.');
    return;
  }

  switch (command) {
    case 'help':
      sendChat(bot, 'Owner commands: !come, !follow, !stop, !status, !help.');
      break;
    case 'status':
      sendChat(bot, describeStatus(bot));
      break;
    case 'come':
      if (!owner) {
        sendChat(bot, 'I cannot see you. Move into view and try again.');
        return;
      }
      bot.pathfinder.setGoal(new goals.GoalNear(
        Math.floor(owner.position.x), Math.floor(owner.position.y), Math.floor(owner.position.z), 1
      ));
      sendChat(bot, 'Coming over.');
      break;
    case 'follow':
      if (!owner) {
        sendChat(bot, 'I cannot see you. Move into view and try again.');
        return;
      }
      bot.pathfinder.setGoal(new goals.GoalFollow(owner, 2), true);
      sendChat(bot, 'I will follow you.');
      break;
    case 'stop':
      bot.pathfinder.setGoal(null);
      bot.clearControlStates();
      sendChat(bot, 'Stopped. I will stay here.');
      break;
    default:
      return;
  }
  log('Owner command: ' + command, 'by ' + username);
}

function scheduleReconnect() {
  if (shuttingDown || reconnectTimer) return;
  const delay = reconnectDelay;
  reconnectDelay = Math.min(config.reconnectMaxMs, Math.round(reconnectDelay * 1.7));
  log('Reconnecting in ' + delay + 'ms.');
  reconnectTimer = setTimeout(() => {
    reconnectTimer = null;
    connect();
  }, delay);
}

function connect() {
  if (shuttingDown) return;
  log('Connecting to ' + config.host + ':' + config.port + ' as ' + config.username +
    ' (auth: ' + config.auth + ').');

  const options = {
    host: config.host, port: config.port, username: config.username, auth: config.auth,
    ...(config.version ? { version: config.version } : {})
  };

  const bot = mineflayer.createBot(options);
  activeBot = bot;
  bot.loadPlugin(pathfinder);

  bot.once('spawn', () => {
    reconnectDelay = config.reconnectMinMs;
    const movements = new Movements(bot);
    // Walking, jumping and swimming are allowed; digging, scaffolding placement, towering and parkour are disabled.
    movements.canDig = false;
    movements.allow1by1towers = false;
    movements.allowParkour = false;
    movements.scafoldingBlocks = [];
    bot.pathfinder.setMovements(movements);
    log('Spawned. Minecraft ' + bot.version + '; username ' + bot.username + '.');
    sendChat(bot, 'Hello! I am ' + config.username +
      '. I can follow you, come to you, and report my status. Type !help.');
  });

  bot.on('chat', (username, message) => {
    if (username === bot.username || !isOwner(username)) return;
    const command = parseOwnerCommand(message, config.username);
    if (command) handleOwnerCommand(bot, username, command);
  });

  bot.on('death', () => {
    bot.pathfinder.setGoal(null);
    bot.clearControlStates();
    log('Emergency stop: bot died.');
  });

  bot.on('health', () => {
    if (bot.health <= 6) {
      bot.pathfinder.setGoal(null);
      bot.clearControlStates();
      log('Emergency navigation stop: health is ' + bot.health + '/20.');
    }
  });

  bot.on('kicked', reason => log('Kicked by server:', String(reason)));
  bot.on('error', error => log('Bot error:', error.message));
  bot.on('end', reason => {
    log('Disconnected:', String(reason ?? 'connection ended'));
    if (activeBot === bot) activeBot = null;
    scheduleReconnect();
  });
}

function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  log('Received ' + signal + '; shutting down.');
  if (reconnectTimer) clearTimeout(reconnectTimer);
  if (activeBot) {
    activeBot.pathfinder?.setGoal(null);
    activeBot.quit('CraftEvo shutting down');
  }
  setTimeout(() => process.exit(0), 250).unref();
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

if (!config.ownerUsername || config.ownerUsername === 'YourMinecraftUsername') {
  log('Configuration required: set OWNER_USERNAME in .env before starting.');
  process.exitCode = 1;
} else {
  connect();
}
