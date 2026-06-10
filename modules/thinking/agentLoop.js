const { generateResponse } = require('../../services/gemini');
const SYSTEM_PROMPT = require('../../profiles/operator/brain');

async function runAgentLoop({ userId, appName, message, history }) {
  const reply = await generateResponse(SYSTEM_PROMPT, history, message);
  return reply;
}

module.exports = { runAgentLoop };
