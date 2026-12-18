require('dotenv').config({ quiet: true });
const Sequelize = require('sequelize');
const pg = require('pg');
const { sslMode, sslRootCert, buildSslOptions } = require('./config/ssl.config');

const host = process.env.DB_HOST;
const port = Number(process.env.DB_PORT) || 5432;
const name = process.env.DB_NAME;
const user = process.env.DB_USERNAME;
console.log("NODE_ENV is:", process.env.NODE_ENV);

console.info('Connecting to database', { host, port, name, user, sslMode, sslRootCert });

const sequelize = new Sequelize(name, user, process.env.DB_PASSWORD, {
  host,
  dialect: 'postgres',
  dialectModule: pg,
  port,
  dialectOptions: {
    connectTimeout: 60000,
    ssl: buildSslOptions(),
  },
  logging: console.log,
});

// Add proper error handling
sequelize.authenticate()
  .then(() => {
    console.log(`Database connection has been established successfully over SSL (sslmode=${sslMode}).`);
  })
  .catch(err => {
    console.error('Unable to connect to the database:', err);
    process.exit(1); // Exit if DB connection fails
  });

module.exports.sequelize = sequelize;
