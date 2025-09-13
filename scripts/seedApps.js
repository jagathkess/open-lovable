require('dotenv').config();
const crypto = require('crypto');
const { connect } = require('../src/config');
const AppMaster = require('../src/modules/appMaster/appMaster.model');

const hash = (v) => crypto.createHash('sha256').update(v).digest('hex');

const gen = () => crypto.randomBytes(16).toString('hex');
const apps = [
  { name: 'AI Builder', code: 'AIB' },
  { name: 'Website',   code: 'WEB' },
  { name: 'Admin',     code: 'ADM' }
];

(async () => {
  await connect(process.env);
  for (const a of apps) {
    const apiKey = gen();
    const secret = crypto.randomBytes(32).toString('hex');
    const doc = {
      name: a.name,
      code: a.code,
      apiKeyHash: hash(apiKey),
      secretHash: hash(secret),
      allowedOrigins: [process.env.CORS_ORIGIN || '*']
    };
    await AppMaster.findOneAndUpdate({ code: a.code }, doc, { upsert: true, new: true });
    console.log(`${a.code} -> API_KEY: ${apiKey}    SECRET: ${secret}`);
    // Save the API_KEY/SECRET securely (only printed once)
  }
  process.exit(0);
})();