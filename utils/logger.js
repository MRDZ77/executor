function log(level, message, data) {
  const levels = ['info', 'warn', 'error'];
  if (!levels.includes(level)) level = 'info';
  const line = data !== undefined
    ? `[OperatorOS][${level.toUpperCase()}] ${message} | ${JSON.stringify(data)}`
    : `[OperatorOS][${level.toUpperCase()}] ${message}`;
  if (level === 'error') {
    console.error(line);
  } else if (level === 'warn') {
    console.warn(line);
  } else {
    console.log(line);
  }
}

module.exports = { log };
