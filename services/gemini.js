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
    client = new GoogleGenerativeAI(apiKey);
  }
  return client;
}

async function generateResponse(systemPrompt, history, userMessage) {
  const genAI = getClient();
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.0-flash-lite',
    systemInstruction: systemPrompt,
  });

  const formattedHistory = history.map((entry) => ({
    role: entry.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: entry.content }],
  }));

  const chat = model.startChat({ history: formattedHistory });
  const result = await chat.sendMessage(userMessage);
  return result.response.text();
}

module.exports = { generateResponse };
