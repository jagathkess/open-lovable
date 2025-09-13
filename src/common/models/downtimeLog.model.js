const mongoose = require('mongoose');

const DowntimeLogSchema = new mongoose.Schema({
  service: { type: String, default: 'assessment-backend' },
  startTime: Date,
  endTime: Date,
  durationMs: Number,
  reason: String,
  metadata: mongoose.Schema.Types.Mixed
}, { timestamps: true });

module.exports = mongoose.model('DowntimeLog', DowntimeLogSchema);