// Talks to Spotware's public demo endpoint. No credentials are needed: the
// version request works before authentication. Run with `npm run test:live`.
import { describe, expect, it } from 'vitest';
import { Connection, CTraderApiError, CTraderClient } from '../src/index.js';

describe.skipIf(!process.env.CTRADER_LIVE_TEST)('demo endpoint', () => {
  it('answers a version request', async () => {
    const connection = new Connection();
    await connection.connect();
    const res = await connection.request('ProtoOAVersionReq', {});
    connection.close();
    expect(res.version).toMatch(/^\d+/);
  });

  it('rejects invalid application credentials with a typed error', async () => {
    const error = await CTraderClient.connect({
      clientId: 'invalid-test-client',
      clientSecret: 'invalid-test-secret',
    }).catch(e => e);
    expect(error).toBeInstanceOf(CTraderApiError);
    expect(error.code).toBe('CH_CLIENT_AUTH_FAILURE');
  });
});
