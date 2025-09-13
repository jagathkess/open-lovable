const AppMaster = require('../../modules/appMaster/appMaster.model'); 
const RequestLog = require('../../modules/logs/requestLog.model');

async function apiAuth(req, res, next) {
  const { apiKey } = req.body;

  if (!apiKey) {
    return res.status(400).json({ error: 'apiKey is required' });
  }

  try {
    // 🔑 check app
    const app = await AppMaster.findOne({ apiKey });
    if (!app) {
      return res.status(403).json({ error: 'Invalid apiKey' });
    }

    req.appInfo = app; // attach app info

    // continue
    next();

    // log after response finishes
    res.on('finish', async () => {
      try {
        await RequestLog.create({
          appName: app.appName,
          appCode: app.appCode,
          apiKey,
          path: req.originalUrl,
          method: req.method,
          body: req.body,
          response: { status: res.statusCode },
          createdAt: new Date()
        });
      } catch (logErr) {
        console.error('RequestLog save failed:', logErr.message);
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
}

module.exports = apiAuth;