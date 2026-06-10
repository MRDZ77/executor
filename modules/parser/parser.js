function parse(input) {
  if (typeof input !== 'string') return '';
  return input.replace(/\0/g, '').trim();
}

module.exports = { parse };
