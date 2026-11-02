import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildAuthUrl, CTraderApiError, exchangeCode, refreshTokens } from '../src/index.js';

afterEach(() => vi.unstubAllGlobals());

const tokens = { accessToken: 'a', refreshToken: 'r', tokenType: 'bearer', expiresIn: 2628000 };

function stubFetch(body: unknown, status = 200) {
  const fetchMock = vi.fn(
    async (_url: string, _init?: RequestInit) =>
      new Response(typeof body === 'string' ? body : JSON.stringify(body), { status }),
  );
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

describe('oauth', () => {
  it('builds the consent URL', () => {
    const url = new URL(
      buildAuthUrl({ clientId: 'abc', redirectUri: 'http://localhost:5599/callback' }),
    );
    expect(url.origin + url.pathname).toBe(
      'https://id.ctrader.com/my/settings/openapi/grantingaccess/',
    );
    expect(url.searchParams.get('client_id')).toBe('abc');
    expect(url.searchParams.get('redirect_uri')).toBe('http://localhost:5599/callback');
    expect(url.searchParams.get('scope')).toBe('accounts');
    expect(
      new URL(buildAuthUrl({ clientId: 'a', redirectUri: 'x', scope: 'trading' })).searchParams.get(
        'scope',
      ),
    ).toBe('trading');
  });

  it('exchanges a code at the fixed token endpoint without following redirects', async () => {
    const fetchMock = stubFetch({ ...tokens, errorCode: null, description: null });
    const result = await exchangeCode({
      clientId: 'id',
      clientSecret: 'secret',
      code: 'c&d=1',
      redirectUri: 'http://localhost:5599/callback',
    });
    expect(result).toEqual(tokens);
    const [href, init] = fetchMock.mock.calls[0]!;
    const url = new URL(href);
    expect(url.origin + url.pathname).toBe('https://openapi.ctrader.com/apps/token');
    expect(url.searchParams.get('grant_type')).toBe('authorization_code');
    expect(url.searchParams.get('code')).toBe('c&d=1');
    expect(init!.redirect).toBe('error');
  });

  it('refreshes tokens', async () => {
    const fetchMock = stubFetch(tokens);
    await refreshTokens({ clientId: 'id', clientSecret: 'secret', refreshToken: 'old' });
    const url = new URL(fetchMock.mock.calls[0]![0]);
    expect(url.searchParams.get('grant_type')).toBe('refresh_token');
    expect(url.searchParams.get('refresh_token')).toBe('old');
  });

  it('throws the server error code', async () => {
    stubFetch({ errorCode: 'ACCESS_DENIED', description: 'Access denied' });
    const error = await refreshTokens({
      clientId: 'id',
      clientSecret: 'secret',
      refreshToken: 'old',
    }).catch(e => e);
    expect(error).toBeInstanceOf(CTraderApiError);
    expect(error.code).toBe('ACCESS_DENIED');
  });

  it('throws on a response without tokens or without JSON', async () => {
    stubFetch({});
    await expect(
      refreshTokens({ clientId: 'i', clientSecret: 's', refreshToken: 'r' }),
    ).rejects.toThrow(/without tokens/);
    stubFetch('<html>', 502);
    await expect(
      refreshTokens({ clientId: 'i', clientSecret: 's', refreshToken: 'r' }),
    ).rejects.toThrow(/502 without JSON/);
  });

  it('does not put the client secret in error messages', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new Error('getaddrinfo ENOTFOUND');
      }),
    );
    const error = await refreshTokens({
      clientId: 'id',
      clientSecret: 'super-secret',
      refreshToken: 'r',
    }).catch(e => e);
    expect(error.message).not.toContain('super-secret');
  });
});
