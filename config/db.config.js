require('dotenv').config();
const fs = require('fs');
const path = require('path');

// SSL with the Nimbuz CA certificate.
// DB_SSL_MODE: require (encrypt only) | verify-ca (encrypt + verify CA) | verify-full (encrypt + verify CA and hostname)
// DB_SSL_ROOT_CERT: path to the CA certificate, e.g. ./certs/nimbuz-tools-root-ca.crt
const sslMode = process.env.DB_SSL_MODE || 'verify-full';
const ssl = { require: true, rejectUnauthorized: sslMode !== 'require' };
if (sslMode !== 'require') {
  ssl.ca = fs.readFileSync(path.resolve(process.env.DB_SSL_ROOT_CERT)).toString();
}
if (sslMode === 'verify-ca') {
  ssl.checkServerIdentity = () => undefined; // skip the hostname check
}
const dialectOptions = { ssl };
console.info('SSL mode from db.config.js file', sslMode);


console.info('Using DB password from db.config.js file', process.env.DB_PASSWORD);
console.log("NODE_ENV is:", process.env.NODE_ENV);
// console.log("dialect is:", config.local.dialect || config.development.dialect);

module.exports = {
  development: {
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    dialectOptions,
  },
  local: {
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    dialectOptions,
  },
    production: {
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    dialectOptions,
  },
  dialectOptions,
};



