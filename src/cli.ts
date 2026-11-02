#!/usr/bin/env node
// `ctrader-one-api login`: runs the OAuth consent flow on this machine and
// prints the tokens as JSON. Node only; the library itself does not need it.
import { createServer } from 'node:http';
import { buildAuthUrl, exchangeCode, type Scope } from './oauth.js';

const CLIENT_ID = process.env.CTRADER_CLIENT_ID;
const CLIENT_SECRET = process.env.CTRADER_CLIENT_SECRET;

const USAGE = `Usage: ctrader-one-api login [--scope accounts|trading] [--port 5599]

Opens the cTrader consent page, waits for the redirect on
http://localhost:<port>/callback and prints the tokens as JSON.

Requires CTRADER_CLIENT_ID and CTRADER_CLIENT_SECRET in the environment, and
http://localhost:<port>/callback registered as a redirect URI of the
application at https://openapi.ctrader.com/apps.`;

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

function getErrorMessage(err: unknown): string {
  if (err instanceof Error && typeof err.message === 'string') return err.message.slice(0, 200);
  return 'Unexpected error';
}

function option(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  return index === -1 ? undefined : args[index + 1];
}

function main(): void {
  const args = process.argv.slice(2);
  if (args[0] !== 'login' || args.includes('--help')) {
    console.log(USAGE);
    process.exit(args[0] === 'login' || args.includes('--help') ? 0 : 1);
  }
  if (!CLIENT_ID || !CLIENT_SECRET) {
    fail('Set CTRADER_CLIENT_ID and CTRADER_CLIENT_SECRET first.');
  }
  const clientId = CLIENT_ID;
  const clientSecret = CLIENT_SECRET;

  const scope = option(args, '--scope') ?? 'accounts';
  if (scope !== 'accounts' && scope !== 'trading') fail('--scope must be accounts or trading');
  const port = Number(option(args, '--port') ?? 5599);
  if (!Number.isInteger(port) || port < 1024 || port > 65535) {
    fail('--port must be a whole number between 1024 and 65535');
  }
  const redirectUri = `http://localhost:${port}/callback`;

  const server = createServer((req, res) => {
    const reply = (status: number, text: string): void => {
      res.writeHead(status, {
        'content-type': 'text/plain; charset=utf-8',
        'cache-control': 'no-store',
        'x-content-type-options': 'nosniff',
      });
      res.end(text);
    };
    const url = new URL(req.url ?? '/', redirectUri);
    if (req.method !== 'GET' || url.pathname !== '/callback') {
      reply(404, 'Not found');
      return;
    }
    const code = url.searchParams.get('code');
    if (!code) {
      reply(400, 'No authorization code in the redirect. You can close this tab.');
      return;
    }
    exchangeCode({ clientId, clientSecret, code, redirectUri }).then(
      tokens => {
        reply(200, 'Signed in. You can close this tab and return to the terminal.');
        console.log(JSON.stringify(tokens, null, 2));
        server.close();
      },
      (err: unknown) => {
        const message = getErrorMessage(err);
        reply(500, 'Could not get tokens. See the terminal for details.');
        console.error(`Token exchange failed: ${message}`);
        server.close();
        process.exitCode = 1;
      },
    );
  });

  server.on('error', () => fail(`Could not listen on port ${port}.`));
  // Loopback only: the callback is never reachable from other machines.
  server.listen(port, '127.0.0.1', () => {
    console.error('Open this URL in your browser and allow access:\n');
    console.error(buildAuthUrl({ clientId, redirectUri, scope: scope as Scope }));
    console.error(`\nWaiting for the redirect on ${redirectUri} ...`);
  });
}

main();
