const mongoose = require("mongoose");

const buildMongoUri = ({ host, port, db, user, pass, authDb }) => {
  const u = encodeURIComponent(user);
  const p = encodeURIComponent(pass);
  return `mongodb://${u}:${p}@${host}:${port}/${db}?authSource=${authDb || "admin"}`;
};

const connect = async (env) => {
  // Prefer full MONGO_URI if provided
  const uri =
    env.MONGO_URI ||
    buildMongoUri({
      host: env.DB_HOST,
      port: env.DB_PORT,
      db: env.DB_NAME,
      user: env.DB_USER,
      pass: env.DB_PASS,
      authDb: env.AUTH_DB,
    });

  console.log("🔌 Connecting to Mongo:", uri.replace(/:[^:@]+@/, ":****@")); // mask password
  return mongoose.connect(uri);
};

module.exports = { connect };