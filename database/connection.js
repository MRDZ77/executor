const mongoose = require('mongoose');
const { log } = require('../utils/logger');

async function connect() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    log('error', 'MONGODB_URI is not set');
    process.exit(1);
  }
  try {
    await mongoose.connect(uri);
    log('info', 'Connected to MongoDB');
  } catch (err) {
    log('error', 'MongoDB connection failed', { message: err.message });
    process.exit(1);
  }
}

module.exports = { connect };
