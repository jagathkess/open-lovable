const mongoose = require('mongoose');

const appMasterSchema = new mongoose.Schema({
  appName: { type: String, required: true },
  appCode: { type: String, required: true, unique: true },
  apiKey: { type: String, required: true, unique: true },
  createdBy: { type: String, default: 'system' },
  createdAt: { type: Date, default: Date.now }
});

// 👇 Force the collection name to as_app_master
module.exports = mongoose.model('AppMaster', appMasterSchema, 'as_app_master');