import 'dotenv/config';

function readInteger(name, fallback, min, max) {
  const raw = process.env[name];
  if (raw === undefined || raw === '') return fallback;
  const value = Number.parseInt(raw, 10);
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new Error(`Invalid ${name}: expected an integer from ${min} to ${max}.`);
  }
  return value;
}

function readRequired(name, fallback) {
  const value = (process.env[name] ?? fallback).trim();
  if (!value) throw new Error(`${name} must not be empty.`);
  return value;
}

const auth = readRequired('MC_AUTH', 'offline').toLowerCase();
if (!['offline', 'microsoft'].includes(auth)) {
  throw new Error('MC_AUTH must be either "offline" or "microsoft".');
}

export const config = Object.freeze({
  host: readRequired('MC_HOST', '127.0.0.1'),
  port: readInteger('MC_PORT', 25565, 1, 65535),
  version: process.env.MC_VERSION?.trim() || false,
  auth,
  username: readRequired('BOT_USERNAME', 'CraftEvo'),
  ownerUsername: readRequired('OWNER_USERNAME', ''),
  reconnectMinMs: readInteger('RECONNECT_MIN_MS', 3000, 500, 120000),
  reconnectMaxMs: readInteger('RECONNECT_MAX_MS', 30000, 1000, 300000)
});

if (config.reconnectMaxMs < config.reconnectMinMs) {
  throw new Error('RECONNECT_MAX_MS must be greater than or equal to RECONNECT_MIN_MS.');
}
