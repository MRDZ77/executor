const { GoogleGenerativeAI } = require('@google/generative-ai');
const { log } = require('../utils/logger');

let client;

function getClient() {
  if (!client) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      log('error', 'GEMINI_API_KEY is not set');
      throw new Error('GEMINI_API_KEY is not set');
    }
    client = new GoogleGenerativeAI(apiKey, { apiVersion: 'v1' });
  }
  return client;
}

async function generateResponse(systemPrompt, history, userMessage) {
  const genAI = getClient();
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.0-flash',
    systemInstruction: systemPrompt,
  });

  const formattedHistory = history.map((entry) => ({
    role: entry.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: entry.content }],
  }));

  const chat = model.startChat({ history: formattedHistory });
  const result = await chat.sendMessage(userMessage);

  const candidate = result.response.candidates?.[0];
  const text = candidate?.content?.parts
    ?.filter(p => !p.thought)
    ?.map(p => p.text)
    ?.join('')
    ?.trim();

  if (!text) {
    log('error', 'Empty response from Gemini', { finishReason: candidate?.finishReason });
    throw new Error('Gemini returned an empty response');
  }

  return text;
}

module.exports = { generateResponse };
