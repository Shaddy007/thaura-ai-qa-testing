const { api } = require('../data/test-data.json');
function requireKey(name) {
  const value = process.env[name];
  if (!value || !value.trim()) throw new Error(`Missing private environment variable: ${name}`);
  return value;
}
class ApiClient {
  constructor(request) { this.request = request; }
  post(body = api.payload, auth = 'valid') {
    const headers = { 'Content-Type': 'application/json' };
    if (auth === 'valid') headers.Authorization = `Bearer ${requireKey('THAURA_API_KEY')}`;
    else if (auth === 'zeroBalance') headers.Authorization = `Bearer ${requireKey('THAURA_ZERO_BALANCE_KEY')}`;
    else if (auth === 'invalid') headers.Authorization = `Bearer ${api.invalidKey}`;
    else if (auth === 'malformed') headers.Authorization = api.malformedHeader;
    else if (auth !== 'missing') throw new Error('Unknown authentication condition');
    return this.request.post(api.endpoint, { headers, data: body, timeout: 30000 });
  }
}
module.exports = { ApiClient };
