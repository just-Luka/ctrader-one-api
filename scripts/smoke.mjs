// Runs the client against a real DEMO account. Build first: npm run build
//
//   CTRADER_CLIENT_ID=... CTRADER_CLIENT_SECRET=... CTRADER_ACCESS_TOKEN=... \
//     node scripts/smoke.mjs [--symbol EURUSD] [--trade]
//
// Without --trade it only reads. With --trade it opens the smallest allowed
// market position on the demo account and closes it again.
import { CTraderClient, volumeFromProtocol } from '../dist/index.js';

const CLIENT_ID = process.env.CTRADER_CLIENT_ID;
const CLIENT_SECRET = process.env.CTRADER_CLIENT_SECRET;
const ACCESS_TOKEN = process.env.CTRADER_ACCESS_TOKEN;

const args = process.argv.slice(2);
const trade = args.includes('--trade');
const symbolName = args.includes('--symbol') ? args[args.indexOf('--symbol') + 1] : 'EURUSD';

if (!CLIENT_ID || !CLIENT_SECRET || !ACCESS_TOKEN) {
  console.error('Set CTRADER_CLIENT_ID, CTRADER_CLIENT_SECRET and CTRADER_ACCESS_TOKEN first.');
  process.exit(1);
}

const step = async (label, run) => {
  process.stdout.write(`${label} ... `);
  try {
    const result = await run();
    console.log('ok', result ?? '');
    return result;
  } catch (error) {
    console.log('FAILED');
    console.error(`  ${error?.name ?? 'Error'}: ${error?.message ?? error}`);
    throw error;
  }
};
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

let client;
try {
  // Demo environment: the client cannot reach live accounts from here.
  await step('connect and authenticate application', async () => {
    client = await CTraderClient.connect({ clientId: CLIENT_ID, clientSecret: CLIENT_SECRET });
    return `server version ${await client.version()}`;
  });

  const accounts = await client.accounts(ACCESS_TOKEN);
  console.log(
    'accounts:',
    accounts.map(a => `${a.ctidTraderAccountId} ${a.isLive ? 'LIVE' : 'demo'} ${a.brokerTitleShort ?? ''}`),
  );
  const demo = accounts.find(a => !a.isLive);
  if (!demo) throw new Error('This token covers no demo account.');

  let account;
  await step(`authenticate account ${demo.ctidTraderAccountId}`, async () => {
    account = await client.account(demo.ctidTraderAccountId, ACCESS_TOKEN);
  });

  await step('balance', () => account.balance());

  const symbol = await step(`find symbol ${symbolName}`, async () => {
    const all = await account.symbols();
    const found = all.find(s => s.symbolName === symbolName);
    if (!found) throw new Error(`${symbolName} not found among ${all.length} symbols`);
    return found;
  });
  const [details] = await account.symbolDetails([symbol.symbolId]);
  console.log(`  digits ${details?.digits}, min volume ${volumeFromProtocol(details?.minVolume ?? 0)} units`);

  await step('quotes for 5 seconds', async () => {
    let count = 0;
    let lastQuote;
    const stop = await account.subscribeQuotes([symbol.symbolId], quote => {
      count++;
      lastQuote = quote;
    });
    await sleep(5000);
    await stop();
    return `${count} updates, last bid ${lastQuote?.bid} ask ${lastQuote?.ask}`;
  });

  await step('last 5 hourly bars', async () => {
    const bars = await account.bars({
      symbolId: symbol.symbolId,
      period: 9, // H1
      from: Date.now() - 7 * 24 * 3600 * 1000,
      to: Date.now(),
      count: 5,
    });
    return bars.at(-1);
  });

  await step('open positions and pending orders', async () => {
    return `${(await account.positions()).length} positions, ${(await account.orders()).length} orders`;
  });

  if (!trade) {
    console.log('\nRead-only checks passed. Add --trade to open and close a minimum-size demo position.');
  } else {
    const executions = [];
    account.onExecution(event => executions.push(event));
    const volume = volumeFromProtocol(details.minVolume);
    await step(`market BUY ${volume} units of ${symbolName}`, async () => {
      const event = await account.marketOrder({
        symbolId: symbol.symbolId,
        side: 'BUY',
        volume,
        label: 'smoke-test',
      });
      return `first event type ${event.executionType}`;
    });
    await sleep(3000);
    const position = (await account.positions()).find(p => p.tradeData.label === 'smoke-test');
    if (!position) {
      console.log('  no open position found; execution events:', executions.map(e => `${e.executionType}${e.errorCode ? ' ' + e.errorCode : ''}`));
      throw new Error('The order did not result in an open position.');
    }
    await step(`close position ${position.positionId}`, async () => {
      const event = await account.closePosition(position.positionId);
      return `first event type ${event.executionType}`;
    });
    await sleep(3000);
    console.log('execution event types seen:', executions.map(e => e.executionType));
    const left = (await account.positions()).filter(p => p.tradeData.label === 'smoke-test').length;
    console.log(left === 0 ? '\nTrade round trip passed.' : `\nWARNING: ${left} smoke-test position(s) still open.`);
  }
} catch {
  process.exitCode = 1;
} finally {
  client?.close();
}
