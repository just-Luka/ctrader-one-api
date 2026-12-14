# ctrader-one-api

A zero-dependency TypeScript client for the [cTrader Open API](https://help.ctrader.com/open-api/).
Authenticate, read accounts, stream quotes and place orders from Node, a
browser, Deno or Bun.

- **No runtime dependencies.** It speaks the API's JSON format over the
  platform's built-in `WebSocket`, so there is no Protobuf toolchain to install.
- **Fully typed.** All 133 messages and 31 enums are generated from Spotware's
  official proto files, with their documentation as JSDoc.
- **Demo by default.** Connecting to the live environment, where orders trade
  real money, needs an explicit `allowLive: true`.

This is an unofficial community package. It is not made or endorsed by
Spotware Systems Ltd. Trading carries risk; test on a demo account first.

## Status

Version 0.1.0. The connection layer is tested
against Spotware's demo server. The authenticated flows (accounts, quotes,
orders) are covered by unit tests against a simulated server and have **not
yet been run against a real trading account**. See [What is tested](#what-is-tested).

## Install

```sh
npm install ctrader-one-api
```

## Before you start

You need three things from cTrader:

1. A cTrader ID and a demo trading account with any cTrader broker.
2. An Open API application, registered at <https://openapi.ctrader.com/apps>.
   Spotware approves applications manually. It gives you a client ID and a
   client secret.
3. An access token for your trading accounts, obtained through the OAuth flow
   below.

Requires Node 22 or newer (for the built-in `WebSocket`), or any modern
browser, Deno or Bun.

## Getting an access token

Add `http://localhost:5599/callback` to your application's redirect URIs,
then run the bundled login command:

```sh
export CTRADER_CLIENT_ID=...
export CTRADER_CLIENT_SECRET=...
npx ctrader-one-api login --scope trading
```

It prints a consent URL, waits for the redirect on your machine and prints
the tokens as JSON. Use `--scope accounts` for read-only access. The access
token lasts about 30 days; the refresh token does not expire, but each
refresh replaces both tokens.

To run the flow inside your own application, use the helpers directly:

```ts
import { buildAuthUrl, exchangeCode, refreshTokens } from 'ctrader-one-api';

const url = buildAuthUrl({ clientId, redirectUri, scope: 'trading' });
// Send the user to `url`. cTrader redirects back with ?code=... (valid 1 minute).
const tokens = await exchangeCode({ clientId, clientSecret, code, redirectUri });
// Later:
const fresh = await refreshTokens({ clientId, clientSecret, refreshToken: tokens.refreshToken });
```

Keep the client secret on a server. Do not ship it in browser code.

## Usage

```ts
import { CTraderClient } from 'ctrader-one-api';

const client = await CTraderClient.connect({
  clientId: process.env.CTRADER_CLIENT_ID!,
  clientSecret: process.env.CTRADER_CLIENT_SECRET!,
}); // demo environment

// Which accounts does this token cover?
const accounts = await client.accounts(accessToken);
const demo = accounts.find(a => !a.isLive)!;

const account = await client.account(demo.ctidTraderAccountId, accessToken);
console.log('Balance:', await account.balance());

// Find a symbol and stream its quotes.
const symbols = await account.symbols();
const eurusd = symbols.find(s => s.symbolName === 'EURUSD')!;
const stop = await account.subscribeQuotes([eurusd.symbolId], quote => {
  console.log(quote.bid, quote.ask);
});

// Buy 1,000 units with a stop loss 20 pips away.
account.onExecution(event => console.log('execution', event.executionType));
const accepted = await account.marketOrder({
  symbolId: eurusd.symbolId,
  side: 'BUY',
  volume: 1000,
  relativeStopLoss: 0.002,
});

// Close it again.
const [position] = await account.positions();
if (position) await account.closePosition(position.positionId);

await stop();
client.close();
```

### Live trading

```ts
const client = await CTraderClient.connect({
  clientId,
  clientSecret,
  environment: 'live',
  allowLive: true, // required; without it the call throws
});
```

Demo and live are separate servers. A demo connection can only reach demo
accounts, and a live connection only live accounts.

## API

### `CTraderClient`

| Method | What it does |
|---|---|
| `CTraderClient.connect(options)` | Opens the connection and authenticates the application |
| `version()` | Server version |
| `accounts(accessToken)` | Trading accounts the token was granted for |
| `account(id, accessToken)` | Authenticates one account and returns an `Account` |
| `onClose(handler)` | Called when the connection closes |
| `close()` | Closes the connection |
| `connection` | The underlying `Connection`, for any message not wrapped here |

### `Account`

| Method | What it does |
|---|---|
| `balance()` | Balance in the deposit currency |
| `trader()` | Raw account details |
| `symbols()` / `symbolDetails(ids)` | Symbol list, and full details for chosen symbols |
| `positions()` / `orders()` | Open positions and pending orders |
| `subscribeQuotes(ids, handler)` | Live bid and ask as real prices; resolves with a stop function |
| `bars({ symbolId, period, from, to })` | Historical bars as real prices |
| `marketOrder`, `limitOrder`, `stopOrder` | New orders; volume in units, prices as real prices |
| `cancelOrder(orderId)` | Cancels a pending order |
| `closePosition(positionId, volume?)` | Closes all or part of a position |
| `amendPosition(positionId, { stopLoss, takeProfit })` | Changes position protection |
| `onExecution(handler)` | Every execution event of the account |
| `request(name, payload)` | Any account-level message, typed, with the account id filled in |

Order methods resolve with the first execution event the server sends back,
normally `ORDER_ACCEPTED`. Fills, rejections and cancellations arrive through
`onExecution`.

### Any other message

Every request in the Open API is available through `connection.request`, typed
by message name:

```ts
const res = await client.connection.request('ProtoOAAssetListReq', {
  ctidTraderAccountId: account.id,
});
client.connection.on('ProtoOATrailingSLChangedEvent', event => { /* ... */ });
```

### Units

The API sends scaled integers. The `Account` helpers convert for you; when you
use raw messages, convert with:

| Helper | Converts |
|---|---|
| `priceFromProtocol(123000)` | to `1.23` (prices are in 1/100000) |
| `volumeFromProtocol(1000)` / `volumeToProtocol(10)` | between protocol volume and units (0.01 of a unit) |
| `moneyFromProtocol(value, moneyDigits)` | money values, using the message's `moneyDigits` |

### Errors

| Class | Meaning |
|---|---|
| `CTraderApiError` | The server answered with an error. `code` holds its name, such as `MARKET_CLOSED`; `retryAfter` is set when rate limited |
| `CTraderTimeoutError` | No response within `requestTimeoutMs` (default 15 seconds) |
| `CTraderConnectionError` | The socket is not open, failed to open, or closed mid-request |

All extend `CTraderError`.

## What is not included

- **Reconnection.** When the socket closes, `onClose` fires and waiting
  requests are rejected. Reconnecting and re-authenticating is up to you.
- **Rate limiting.** The API allows 50 requests a second per connection and 5
  a second for historical data. The client does not queue or throttle; a
  breach surfaces as a `CTraderApiError` with `retryAfter`.
- **The Protobuf transport.** Only the JSON endpoint is used.
- **Very large integers.** 64-bit values are read as JavaScript numbers. A
  value beyond `Number.MAX_SAFE_INTEGER` is left as the string the server
  sent.

## What is tested

- 37 unit tests run the connection, client, OAuth helpers and unit conversion
  against a simulated socket.
- `npm run test:live` connects to Spotware's public demo endpoint and checks a
  version request and the rejection of invalid application credentials. This
  confirms the endpoint, the JSON envelope and error handling.
- Not yet verified against a real account: account authentication, quotes,
  bars and orders. In particular, how the server formats enum and 64-bit
  fields in JSON is unconfirmed; the client accepts both names and numbers on
  input and sends numbers.

## Development

```sh
npm install
npm run generate    # rebuild src/generated/messages.ts from protos/
npm run typecheck
npm test
npm run test:live   # needs network access
npm run build
```

## Licence

MIT. The files in `protos/` and the message documentation derived from them
are © Spotware, published under the MIT licence at
[spotware/openapi-proto-messages](https://github.com/spotware/openapi-proto-messages);
see `protos/LICENSE`.
