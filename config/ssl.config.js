require('dotenv').config({ quiet: true });
const fs = require('fs');
const path = require('path');

// Supported values follow libpq's sslmode names.
// The Nimbuz server rejects non-SSL connections, so "disable" is not allowed.
const SSL_MODES = ['require', 'verify-ca', 'verify-full'];

const sslMode = (process.env.DB_SSL_MODE || 'verify-full').toLowerCase();
const sslRootCert = process.env.DB_SSL_ROOT_CERT;

const buildSslOptions = () => {
  if (!SSL_MODES.includes(sslMode)) {
    throw new Error(
      `Invalid DB_SSL_MODE "${sslMode}". Use one of: ${SSL_MODES.join(', ')}`,
    );
  }

  // require: encrypt only, do not verify the server certificate.
  if (sslMode === 'require') {
    return { require: true, rejectUnauthorized: false };
  }

  if (!sslRootCert) {
    throw new Error(
      `DB_SSL_ROOT_CERT must point to the CA certificate when DB_SSL_MODE=${sslMode}`,
    );
  }

  const caPath = path.resolve(sslRootCert);
  if (!fs.existsSync(caPath)) {
    throw new Error(`CA certificate not found at ${caPath}`);
  }

  const ssl = {
    require: true,
    rejectUnauthorized: true,
    ca: fs.readFileSync(caPath).toString(),
  };

  // verify-ca: trust the CA chain but skip the hostname check.
  if (sslMode === 'verify-ca') {
    ssl.checkServerIdentity = () => undefined;
  }

  // verify-full: CA chain + hostname check (Node.js TLS default).
  return ssl;
};

module.exports = { sslMode, sslRootCert, buildSslOptions };
