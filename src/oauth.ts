import { CTraderApiError, CTraderError } from './errors.js';

export type Scope = 'accounts' | 'trading';

export interface Tokens {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  /** Lifetime of the access token in seconds. */
  expiresIn: number;
}

export interface AuthUrlOptions {
  clientId: string;
  /** Must be one of the redirect URIs registered for the application. */
  redirectUri: string;
  /** `accounts` is read-only, `trading` also allows orders. Defaults to `accounts`. */
  scope?: Scope;
}

const AUTH_URL = 'https://id.ctrader.com/my/settings/openapi/grantingaccess/';
const TOKEN_URL = 'https://openapi.ctrader.com/apps/token';

/** Builds the URL where the user grants the application access to their accounts. */
export function buildAuthUrl(options: AuthUrlOptions): string {
  const url = new URL(AUTH_URL);
  url.searchParams.set('client_id', options.clientId);
  url.searchParams.set('redirect_uri', options.redirectUri);
  url.searchParams.set('scope', options.scope ?? 'accounts');
  url.searchParams.set('product', 'web');
  return url.href;
}

/** Exchanges the one-minute authorization code from the redirect for tokens. */
export function exchangeCode(options: {
  clientId: string;
  clientSecret: string;
  code: string;
  redirectUri: string;
}): Promise<Tokens> {
  return requestTokens({
    grant_type: 'authorization_code',
    code: options.code,
    redirect_uri: options.redirectUri,
    client_id: options.clientId,
    client_secret: options.clientSecret,
  });
}

/**
 * Gets a new token pair. The old access token and refresh token stop
 * working, so store the returned pair.
 */
export function refreshTokens(options: {
  clientId: string;
  clientSecret: string;
  refreshToken: string;
}): Promise<Tokens> {
  return requestTokens({
    grant_type: 'refresh_token',
    refresh_token: options.refreshToken,
    client_id: options.clientId,
    client_secret: options.clientSecret,
  });
}

async function requestTokens(params: Record<string, string>): Promise<Tokens> {
  // The token endpoint is a fixed Spotware address; only the query varies.
  const ALLOWED_HOSTS = ['openapi.ctrader.com'];
  const url = new URL(TOKEN_URL);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  if (url.protocol !== 'https:' || !ALLOWED_HOSTS.includes(url.hostname)) {
    throw new CTraderError('Token endpoint is not allowed');
  }

  let response: Response;
  try {
    response = await fetch(url.href, { redirect: 'error', headers: { accept: 'application/json' } });
  } catch {
    throw new CTraderError('Could not reach the cTrader token endpoint');
  }
  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new CTraderError(`Token endpoint answered ${response.status} without JSON`);
  }
  const data = (typeof body === 'object' && body !== null ? body : {}) as Record<string, unknown>;
  if (typeof data.errorCode === 'string' && data.errorCode) {
    throw new CTraderApiError(
      data.errorCode,
      typeof data.description === 'string' ? data.description : undefined,
      'token',
    );
  }
  if (typeof data.accessToken !== 'string' || typeof data.refreshToken !== 'string') {
    throw new CTraderError(`Token endpoint answered ${response.status} without tokens`);
  }
  return {
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
    tokenType: typeof data.tokenType === 'string' ? data.tokenType : 'bearer',
    expiresIn: typeof data.expiresIn === 'number' ? data.expiresIn : 0,
  };
}
