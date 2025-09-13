const mongoose = require('mongoose');
const ApiLogSchema = new mongoose.Schema({
  method: String,
  path: String,
  statusCode: Number,
  responseTimeMs: Number,
  ip: String,
  userAgent: String,
  appCode: String
}, { timestamps: true });
module.exports = mongoose.model('ApiLog', ApiLogSchema);