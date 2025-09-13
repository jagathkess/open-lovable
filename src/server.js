require('dotenv').config();
const http = require('http');
const express = require('express');
const { connect } = require('./config');
const logger = require('./common/utils/logger');
const DowntimeLog = require('./common/models/downtimeLog.model');

const app = require('./app'); // express app configured with routers + middlewares

const PORT = process.env.PORT || 4000;

let server;
let currentUpLogId = null;

async function start() {
  await connect(process.env);
  // If previous downtime record left open (no endTime), update it as unplanned restart
  await DowntimeLog.updateMany({ endTime: null }, { $set: { endTime: new Date(), reason: 'unplanned-restart' } });

  // create a "up" record that we will close on shutdown
  const up = await DowntimeLog.create({ startTime: new Date(), reason: 'up' });
  currentUpLogId = up._id;

  server = http.createServer(app);
  server.listen(PORT, () => logger.info(`Listening on ${PORT}`));
}

async function graceful() {
  try {
    logger.info('Graceful shutdown start');
    const end = new Date();
    if (currentUpLogId) {
      await DowntimeLog.findByIdAndUpdate(currentUpLogId, { endTime: end, durationMs: end - (await DowntimeLog.findById(currentUpLogId)).startTime });
    }
    server.close(() => {
      logger.info('Server closed.');
      process.exit(0);
    });
    setTimeout(() => {
      logger.error('Force exit');
      process.exit(1);
    }, 10_000);
  } catch (err) {
    logger.error('Shutdown error', err);
    process.exit(1);
  }
}

process.on('SIGINT', graceful);
process.on('SIGTERM', graceful);

start().catch(err => {
  logger.error('Start failed', err);
  process.exit(1);
});