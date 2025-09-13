const ApiLog = require('../models/apiLog.model');
const logger = require('../utils/logger');

module.exports = (req, res, next) => {
  const start = process.hrtime();
  res.on('finish', () => {
    const diff = process.hrtime(start);
    const ms = diff[0]*1000 + diff[1]/1e6;
    logger.info({ method: req.method, url: req.originalUrl, status: res.statusCode, timeMs: ms, ip: req.ip });

    // async write to DB (non-blocking)
    ApiLog.create({
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      responseTimeMs: ms,
      ip: req.ip,
      userAgent: req.headers['user-agent'] || '',
      appCode: req.appInfo?.code || null
    }).catch(e => logger.error('ApiLog write failed', e));
  });
  next();
};