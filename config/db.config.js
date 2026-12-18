require('dotenv').config();

// SSL: DB_SSL=true -> encrypted connection (no CA certificate needed), DB_SSL=false -> plain connection.
const dialectOptions = process.env.DB_SSL === 'true'
  ? { ssl: { require: true, rejectUnauthorized: false } }
  : {};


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



