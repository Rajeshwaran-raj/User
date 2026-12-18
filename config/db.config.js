require('dotenv').config({ quiet: true });
const { sslMode, buildSslOptions } = require('./ssl.config');

console.log("NODE_ENV is:", process.env.NODE_ENV);
console.info('SSL mode from db.config.js file', sslMode);

const baseConfig = {
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  dialect: 'postgres',
  dialectOptions: {
    ssl: buildSslOptions(),
  },
};

module.exports = {
  development: { ...baseConfig },
  local: { ...baseConfig },
  production: { ...baseConfig },
};
