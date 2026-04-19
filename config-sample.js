module.exports = {
  auth0Domain: process.env.AUTH0_DOMAIN || 'dev-89r2q46d.us.auth0.com',
  path: process.env.SAML_PATH || '/callback',
  entryPoint: process.env.SAML_ENTRY_POINT || 'https://dev-89r2q46d.us.auth0.com/samlp/YOUR_CLIENTID',
  issuer: 'urn:cwdev-89r2q46d.auth0.com',
  client_id: 'YOUR_CLLIENTID',
  cert: process.env.SAML_CERT || `-----BEGIN CERTIFICATE-----
CERTIFICATE
-----END CERTIFICATE-----`
};
