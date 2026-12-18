require('dotenv').config({ quiet: true });

// SSL is required by the database server; connections without SSL are rejected.
// DB_SSL=true  -> encrypted connection (server certificate is not verified, no CA file needed)
// DB_SSL=false -> plain connection (local development only)
const sslEnabled = (process.env.DB_SSL || 'true').toLowerCase() === 'true';

const dialectOptions = sslEnabled
  ? { ssl: { require: true, rejectUnauthorized: false } }
  : {};

console.log("NODE_ENV is:", process.env.NODE_ENV);
console.info('SSL enabled from db.config.js file', sslEnabled);

const baseConfig = {
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  dialect: 'postgres',
  dialectOptions,
};

module.exports = {
  development: { ...baseConfig },
  local: { ...baseConfig },
  production: { ...baseConfig },
  sslEnabled,
  dialectOptions,
};
