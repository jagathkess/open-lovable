const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const apiLogger = require('./common/middlewares/apiLogger');
const { handler: errorHandler } = require('./common/middlewares/errorHandler');
const appMasterRoutes = require('./modules/appMaster/appMaster.routes');
const apiAuth = require('./common/middlewares/apiAuth');
// const authRoutes = require('./modules/auth/auth.routes');
// app.use('/api/v1/app/auth', authRoutes);
const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json({ limit: '1mb' }));
app.use(rateLimit({ windowMs: 1000 * 60, max: 120 })); // simple rate limit
app.use(apiLogger);


const blogRoutes = require('./modules/blogs/blog.routes');

// protect all app routes with apiKey check + log
app.use('/api/v1/app', apiAuth, appMasterRoutes);
app.use('/api/v1/app', apiAuth, blogRoutes);

// health check
app.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));

// error handler (last)
app.use(errorHandler);

module.exports = app;
