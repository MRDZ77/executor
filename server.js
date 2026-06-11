const express = require('express');
const { connect } = require('./database/connection');
const { processMessage } = require('./modules/router');
const { log } = require('./utils/logger');

const app = express();
app.use(express.json());
app.use(express.static('public'));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', system: 'OperatorOS' });
});

app.post('/chat', async (req, res) => {
  const { userId, message, appName } = req.body;

  if (!userId || !message) {
    return res.status(400).json({ success: false, error: 'userId and message are required' });
  }

  const result = await processMessage({ appName: appName || 'OperatorOS', userId, message });
  return res.json(result);
});

const PORT = process.env.PORT || 3000;

async function start() {
  await connect();
  app.listen(PORT, () => {
    log('info', `OperatorOS running on port ${PORT}`);
  });

  setInterval(() => {
    log('info', 'KeepAlive ping');
  }, 14 * 60 * 1000);
}

start();
