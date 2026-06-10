const { parse } = require('../parser/parser');
const { saveInteraction, getRecentHistory } = require('../memory/handler');
const { runAgentLoop } = require('../thinking/agentLoop');
const { log } = require('../../utils/logger');

async function processMessage({ appName, userId, message }) {
  const cleanMessage = parse(message);
  const cleanUserId = parse(userId);
  const cleanAppName = parse(appName || 'OperatorOS');

  try {
    const history = await getRecentHistory({ userId: cleanUserId, appName: cleanAppName });

    const reply = await runAgentLoop({
      userId: cleanUserId,
      appName: cleanAppName,
      message: cleanMessage,
      history,
    });

    await saveInteraction({ userId: cleanUserId, appName: cleanAppName, role: 'user', content: cleanMessage });
    await saveInteraction({ userId: cleanUserId, appName: cleanAppName, role: 'assistant', content: reply });

    log('info', 'Message processed', { userId: cleanUserId, appName: cleanAppName });
    return { success: true, reply };
  } catch (err) {
    log('error', 'processMessage failed', { message: err.message });
    return { success: false, error: err.message };
  }
}

module.exports = { processMessage };
