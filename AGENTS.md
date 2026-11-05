# Agent guide for ctrader-one-api

Read this before changing anything. `README.md` is the user-facing reference;
this file covers what a contributor needs that the README does not say.

## What this is

A zero-dependency TypeScript client for the cTrader Open API (Spotware's
public trading API), intended to be published open source on GitHub (MIT) and
on npm as `ctrader-one-api`.

The owner asked for an installable open-source package to "communicate with
[a trading] account, open trade etc." through an API, in TypeScript. cTrader
Open API was chosen because it is the public, documented route that works
with any cTrader broker account. The package is broker-neutral: it connects
only to Spotware's servers and must not name or special-case any broker.

The owner chose to build this although similar packages exist (see Prior
art). The chosen differences are: zero runtime dependencies, JSON over the
built-in WebSocket (so it also runs in browsers), types generated from the
official proto files, and demo-only by default.

## Current state (2026-12-09)

- Version 0.1.0. Typecheck, 37 unit tests, 2 live tests and the build pass.
- The code is public at `github.com/just-Luka/ctrader-one-api`, branch `main`.
  At the owner's request the commits carry dates from 30 Oct to 5 Nov 2026.
- Not published to npm yet.
- The npm name `ctrader-one-api` was free on 2026-12-09.
- The owner has not yet registered an Open API application, so there are no
  credentials and nothing authenticated has been run against a real account.

## Commands

```sh
npm install
npm run generate    # protos/*.proto -> src/generated/messages.ts
npm run typecheck   # tsc --noEmit, covers src and test
npm test            # vitest run; the live test file is skipped
npm run test:live   # hits wss://demo.ctraderapi.com:5036, no credentials needed
npm run build       # tsc -p tsconfig.build.json, emits dist/
node scripts/smoke.mjs [--symbol EURUSD] [--trade]
                    # real demo-account check; needs CTRADER_CLIENT_ID,
                    # CTRADER_CLIENT_SECRET and CTRADER_ACCESS_TOKEN, and a
                    # build. Read-only unless --trade, which opens and closes
                    # a minimum-size demo position. Not yet run with real
                    # credentials.
```

Node 22+. Run typecheck, test and build before saying a change is done.

## Layout

```
protos/                 Spotware's proto files, vendored unchanged (MIT, see protos/LICENSE)
scripts/generate.mjs    line-based proto2 parser that writes src/generated/messages.ts
src/
  generated/messages.ts GENERATED. Enums, message interfaces, PAYLOAD_TYPE,
                        MESSAGE_NAME, MessageMap, ResponseMap, ENUMS, FIELD_META
  connection.ts         WebSocket transport: request/response matching by
                        clientMsgId, heartbeat, events, payload normalising,
                        the allowLive guard, the fixed endpoint URLs
  client.ts             CTraderClient (app session) and Account (helpers)
  oauth.ts              buildAuthUrl, exchangeCode, refreshTokens (fetch)
  units.ts              price, volume and money scaling
  errors.ts             CTraderError and subclasses
  cli.ts                `ctrader-one-api login`, the only file that imports node:*
  index.ts              public exports
test/
  fake-socket.ts        in-memory WebSocket used by the unit tests
  *.test.ts             unit tests; live.test.ts runs only with CTRADER_LIVE_TEST=1
```

## Conventions

- **No runtime dependencies.** Dev dependencies are typescript, vitest and
  @types/node only. Do not add a Protobuf or WebSocket library.
- **Never edit `src/generated/` by hand.** Change `scripts/generate.mjs` or
  update `protos/`, then run `npm run generate`. CI fails if the generated
  file is out of date.
- **Library code must run in a browser.** Only `src/cli.ts` may import
  `node:*` modules.
- **Endpoints are fixed in code** (`ENDPOINTS` in connection.ts, the token and
  consent URLs in oauth.ts). Do not add an option that lets a caller supply a
  host. Tests inject a socket through `webSocketFactory` instead.
- **Live trading stays opt-in.** `environment: 'live'` must keep throwing
  without `allowLive: true`.
- **Helpers take human units** (real prices, volume in units) and convert with
  `units.ts`. Raw `request()` calls use protocol units unchanged.
- **Secrets never appear in error messages or logs.** There is a test for the
  client secret in oauth.test.ts.
- Requests answered by an execution event instead of a `...Res` message are
  listed in `EXECUTION_REQUESTS` in the generator.

## Facts established by testing the demo server (2026-12-09)

- `wss://demo.ctraderapi.com:5036` accepts JSON text frames shaped
  `{clientMsgId, payloadType, payload}` and answers in the same shape.
- `ProtoOAVersionReq` (2104) is answered before application auth; the server
  reported version "102".
- Wrong application credentials give `ProtoOAErrorRes` (2142) with
  `errorCode: "CH_CLIENT_AUTH_FAILURE"`, then the server closes the socket
  with code 1000.

## Unverified or unfinished

- Everything after application auth is untested against a real server:
  account auth, account list, symbols, quotes, bars, orders.
- JSON encoding of enums and 64-bit integers is unconfirmed. The client sends
  numbers and accepts numbers or names/strings (`normalize` in connection.ts).
  If the server rejects numeric enums on input, sending needs a matching
  conversion.
- Whether the fill event after ORDER_ACCEPTED carries the request's
  `clientMsgId` is unknown, so order helpers resolve on the first event.
- The token endpoint is called with GET. Spotware's docs show GET for the
  code exchange and POST in the refresh example.
- The docs name two hostnames (`demo.ctraderapi.com` and `live1.p.ctrader.com`);
  the first is used and the demo one is confirmed working.
- No reconnection, no rate limiter, no Protobuf transport.
- The docs page on error codes and the P&L calculation pages were not read.

## Prior art (checked 2026-12-09)

- `ctrader-ts` (npm, 7 GitHub stars, v1.0.1 from March 2026): the closest
  match; depends on protobufjs, commander and @clack/prompts, 3.8 MB unpacked.
- `ctrader-x` (npm, v0.4.5): TypeScript SDK with reconnection.
- `@reiryoku/ctrader-layer` (npm, 2022, unmaintained) and several forks.
- Spotware's official SDKs are Python (`OpenApiPy`) and C# (`OpenAPI.Net`)
  only. Their old JS/TS repos target the retired Connect API.

## Identity and publishing rules

- This is a personal project. Commits use the personal git identity that
  applies automatically under `~/Development/Web4/`; confirm with
  `git config user.email` before the first commit.
- Remote: `git@github.com:just-Luka/ctrader-one-api.git` (SSH). Do not use the
  `gh` CLI to create or change anything.
- No `Co-Authored-By` or "Generated with" lines in commits.
- Keep any employer name, work handle or work email out of every file and
  commit; search for them before a first commit or a publish. Do not copy
  code, protocol details or hostnames from any private or employer repository.
- npm publish: `npm publish --access public --userconfig ~/Development/Web4/.npmrc`.
  Never print or commit that file.
- Pushing and publishing are outward-facing: ask the owner before doing
  either. Add the `npm install` line to the README only after publishing.
- Spotware's terms ask developers for contact details, including employer,
  when registering an application. That is the owner's decision to make.
