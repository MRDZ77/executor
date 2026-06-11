const OpenAI = require('openai');
const { log } = require('../utils/logger');

let client;

function getClient() {
  if (!client) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      log('error', 'GEMINI_API_KEY (OpenAI key) is not set');
      throw new Error('GEMINI_API_KEY is not set');
    }
    client = new OpenAI({ apiKey });
  }
  return client;
}

async function generateResponse(systemPrompt, history, userMessage) {
  const openai = getClient();

  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.map((entry) => ({
      role: entry.role === 'assistant' ? 'assistant' : 'user',
      content: entry.content,
    })),
    { role: 'user', content: userMessage },
  ];

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages,
  });

  const text = completion.choices?.[0]?.message?.content?.trim();

  if (!text) {
    log('error', 'Empty response from OpenAI', { finishReason: completion.choices?.[0]?.finish_reason });
    throw new Error('OpenAI returned an empty response');
  }

  return text;
}

module.exports = { generateResponse };
