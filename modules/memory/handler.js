const mongoose = require('mongoose');

const interactionSchema = new mongoose.Schema({
  userId:    { type: String, required: true },
  appName:   { type: String, required: true },
  role:      { type: String, required: true },
  content:   { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

const Interaction = mongoose.model('Interaction', interactionSchema);

async function saveInteraction({ userId, appName, role, content }) {
  await Interaction.create({ userId, appName, role, content });
}

async function getRecentHistory({ userId, appName, limit = 20 }) {
  const records = await Interaction
    .find({ userId, appName })
    .sort({ timestamp: -1 })
    .limit(limit)
    .lean();
  return records.reverse();
}

module.exports = { saveInteraction, getRecentHistory };
