const mongoose = require('mongoose');

const RequestLogSchema = new mongoose.Schema({
  appName: String,
  appCode: String,
  apiKey: String,
  path: String,
  method: String,
  body: Object,
  response: Object,
  createdAt: { type: Date, default: Date.now },
}, { collection: 'request_logs' });

module.exports = mongoose.model('RequestLog', RequestLogSchema);