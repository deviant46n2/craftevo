const aliases = new Map([
  ['come', 'come'], ['come here', 'come'], ['come to me', 'come'],
  ['follow', 'follow'], ['follow me', 'follow'],
  ['stop', 'stop'], ['stop following', 'stop'], ['stay', 'stop'],
  ['status', 'status'], ['help', 'help'], ['?', 'help']
]);

export function parseOwnerCommand(message, botUsername = '') {
  let text = String(message ?? '').trim().toLowerCase();
  if (!text) return null;

  if (botUsername) {
    text = text.replace(new RegExp('^@?' + escapeRegExp(botUsername.toLowerCase()) + '[,:]?\\s*'), '');
  }
  text = text.replace(/^!/, '').replace(/[.!?]+$/, '').trim();
  return aliases.get(text) ?? null;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^\${}()|[\]\\]/g, '\\$&');
}
