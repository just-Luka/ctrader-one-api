import { describe, expect, it } from 'vitest';
import {
  CTraderApiError,
  CTraderClient,
  CTraderError,
  PAYLOAD_TYPE,
  ProtoOAOrderType,
  ProtoOATradeSide,
  ProtoOATrendbarPeriod,
} from '../src/index.js';
import { fakeFactory, type FakeSocket } from './fake-socket.js';

const P = PAYLOAD_TYPE;

/** Connects a client against a fake server that answers with `answers`. */
async function connect(answers: Record<number, (payload: any) => [number, unknown]> = {}) {
  const fake = fakeFactory();
  const promise = CTraderClient.connect({
    clientId: 'id',
    clientSecret: 'secret',
    webSocketFactory: fake.factory,
  });
  const socket: FakeSocket = fake.socket;
  const table: Record<number, (payload: any) => [number, unknown]> = {
    [P.ProtoOAApplicationAuthReq]: () => [P.ProtoOAApplicationAuthRes, {}],
    [P.ProtoOAAccountAuthReq]: p => [
      P.ProtoOAAccountAuthRes,
      { ctidTraderAccountId: p.ctidTraderAccountId },
    ],
    ...answers,
  };
  socket.responder = frame => {
    const answer = table[frame.payloadType];
    if (!answer) return;
    const [payloadType, payload] = answer(frame.payload);
    queueMicrotask(() => socket.reply(frame, payloadType, payload));
  };
  socket.open();
  const client = await promise;
  return { client, socket };
}

const last = (socket: FakeSocket, payloadType: number) =>
  socket.requests.filter(f => f.payloadType === payloadType).at(-1)!.payload;

describe('CTraderClient', () => {
  it('authenticates the application on connect', async () => {
    const { socket } = await connect();
    expect(socket.requests[0]).toMatchObject({
      payloadType: 2100,
      payload: { clientId: 'id', clientSecret: 'secret' },
    });
  });

  it('closes the socket and throws when application auth fails', async () => {
    const fake = fakeFactory();
    const promise = CTraderClient.connect({
      clientId: 'id',
      clientSecret: 'bad',
      webSocketFactory: fake.factory,
    });
    fake.socket.responder = frame =>
      queueMicrotask(() =>
        fake.socket.reply(frame, P.ProtoOAErrorRes, { errorCode: 'CH_CLIENT_AUTH_FAILURE' }),
      );
    fake.socket.open();
    await expect(promise).rejects.toBeInstanceOf(CTraderApiError);
    expect(fake.socket.closed).toBe(true);
  });

  it('requires credentials', async () => {
    await expect(CTraderClient.connect({ clientId: '', clientSecret: '' })).rejects.toBeInstanceOf(
      CTraderError,
    );
  });

  it('lists accounts for an access token', async () => {
    const { client, socket } = await connect({
      [P.ProtoOAGetAccountListByAccessTokenReq]: () => [
        P.ProtoOAGetAccountListByAccessTokenRes,
        {
          accessToken: 't',
          ctidTraderAccount: [{ ctidTraderAccountId: 7, isLive: false, brokerTitleShort: 'Demo' }],
        },
      ],
    });
    expect(await client.accounts('t')).toEqual([
      { ctidTraderAccountId: 7, isLive: false, brokerTitleShort: 'Demo' },
    ]);
    expect(last(socket, P.ProtoOAGetAccountListByAccessTokenReq)).toEqual({ accessToken: 't' });
  });
});

describe('Account', () => {
  it('authenticates the account and fills its id into requests', async () => {
    const { client, socket } = await connect({
      [P.ProtoOATraderReq]: p => [
        P.ProtoOATraderRes,
        {
          ctidTraderAccountId: p.ctidTraderAccountId,
          trader: { ctidTraderAccountId: 7, balance: 1005309, moneyDigits: 2 },
        },
      ],
    });
    const account = await client.account(7, 'token');
    expect(last(socket, P.ProtoOAAccountAuthReq)).toEqual({
      ctidTraderAccountId: 7,
      accessToken: 'token',
    });
    expect(await account.balance()).toBe(10053.09);
    expect(last(socket, P.ProtoOATraderReq)).toEqual({ ctidTraderAccountId: 7 });
  });

  it('sends a market order in protocol units', async () => {
    const { client, socket } = await connect({
      [P.ProtoOANewOrderReq]: () => [
        P.ProtoOAExecutionEvent,
        { ctidTraderAccountId: 7, executionType: 'ORDER_ACCEPTED' },
      ],
    });
    const account = await client.account(7, 'token');
    const event = await account.marketOrder({
      symbolId: 1,
      side: 'BUY',
      volume: 1000,
      relativeStopLoss: 0.002,
      label: 'test',
    });
    expect(event.executionType).toBe(2);
    expect(last(socket, P.ProtoOANewOrderReq)).toEqual({
      ctidTraderAccountId: 7,
      symbolId: 1,
      orderType: ProtoOAOrderType.MARKET,
      tradeSide: ProtoOATradeSide.BUY,
      volume: 100000,
      relativeStopLoss: 200,
      label: 'test',
    });
  });

  it('sends limit and stop orders with their price', async () => {
    const { client, socket } = await connect({
      [P.ProtoOANewOrderReq]: () => [
        P.ProtoOAExecutionEvent,
        { ctidTraderAccountId: 7, executionType: 2 },
      ],
    });
    const account = await client.account(7, 'token');
    await account.limitOrder({ symbolId: 1, side: 'SELL', volume: 10, price: 1.25, stopLoss: 1.3 });
    expect(last(socket, P.ProtoOANewOrderReq)).toMatchObject({
      orderType: ProtoOAOrderType.LIMIT,
      tradeSide: ProtoOATradeSide.SELL,
      limitPrice: 1.25,
      stopLoss: 1.3,
      volume: 1000,
    });
    await account.stopOrder({ symbolId: 1, side: 'BUY', volume: 10, price: 1.4 });
    expect(last(socket, P.ProtoOANewOrderReq)).toMatchObject({
      orderType: ProtoOAOrderType.STOP,
      stopPrice: 1.4,
    });
  });

  it('rejects bad order input before sending anything', async () => {
    const { client, socket } = await connect();
    const account = await client.account(7, 'token');
    const sentBefore = socket.requests.length;
    await expect(
      account.marketOrder({ symbolId: 1, side: 'BUY', volume: 10, stopLoss: 1.1 }),
    ).rejects.toThrow(/relativeStopLoss/);
    await expect(account.marketOrder({ symbolId: 1, side: 'BUY', volume: 0 })).rejects.toThrow(
      /volume/,
    );
    await expect(
      account.marketOrder({ symbolId: 1, side: 'HOLD' as never, volume: 1 }),
    ).rejects.toThrow(/side/);
    expect(socket.requests.length).toBe(sentBefore);
  });

  it('closes a whole position by reading its volume first', async () => {
    const { client, socket } = await connect({
      [P.ProtoOAReconcileReq]: () => [
        P.ProtoOAReconcileRes,
        {
          ctidTraderAccountId: 7,
          position: [
            { positionId: 5, tradeData: { symbolId: 1, volume: 250000, tradeSide: 1 } },
          ],
        },
      ],
      [P.ProtoOAClosePositionReq]: () => [
        P.ProtoOAExecutionEvent,
        { ctidTraderAccountId: 7, executionType: 2 },
      ],
    });
    const account = await client.account(7, 'token');
    await account.closePosition(5);
    expect(last(socket, P.ProtoOAClosePositionReq)).toEqual({
      ctidTraderAccountId: 7,
      positionId: 5,
      volume: 250000,
    });
    await account.closePosition(5, 500);
    expect(last(socket, P.ProtoOAClosePositionReq).volume).toBe(50000);
    await expect(account.closePosition(99)).rejects.toThrow(/not open/);
  });

  it('streams quotes as real prices for its own account and symbols only', async () => {
    const { client, socket } = await connect({
      [P.ProtoOASubscribeSpotsReq]: () => [P.ProtoOASubscribeSpotsRes, { ctidTraderAccountId: 7 }],
      [P.ProtoOAUnsubscribeSpotsReq]: () => [
        P.ProtoOAUnsubscribeSpotsRes,
        { ctidTraderAccountId: 7 },
      ],
    });
    const account = await client.account(7, 'token');
    const quotes: any[] = [];
    const stop = await account.subscribeQuotes([1], quote => quotes.push(quote));
    const spot = (payload: object) => socket.receive({ payloadType: P.ProtoOASpotEvent, payload });
    spot({ ctidTraderAccountId: 7, symbolId: 1, bid: 108512, ask: 108520, timestamp: 1700 });
    spot({ ctidTraderAccountId: 7, symbolId: 2, bid: 1 });
    spot({ ctidTraderAccountId: 8, symbolId: 1, bid: 1 });
    expect(quotes).toEqual([{ symbolId: 1, bid: 1.08512, ask: 1.0852, timestamp: 1700 }]);
    await stop();
    spot({ ctidTraderAccountId: 7, symbolId: 1, bid: 108513 });
    expect(quotes).toHaveLength(1);
    expect(last(socket, P.ProtoOAUnsubscribeSpotsReq)).toEqual({
      ctidTraderAccountId: 7,
      symbolId: [1],
    });
  });

  it('converts trend bars to prices and millisecond times', async () => {
    const { client, socket } = await connect({
      [P.ProtoOAGetTrendbarsReq]: () => [
        P.ProtoOAGetTrendbarsRes,
        {
          ctidTraderAccountId: 7,
          period: 'H1',
          trendbar: [
            {
              volume: 120,
              low: 108000,
              deltaOpen: 100,
              deltaClose: 250,
              deltaHigh: 400,
              utcTimestampInMinutes: 28000000,
            },
          ],
        },
      ],
    });
    const account = await client.account(7, 'token');
    const bars = await account.bars({
      symbolId: 1,
      period: ProtoOATrendbarPeriod.H1,
      from: 0,
      to: 1000,
    });
    expect(bars).toEqual([
      { time: 1680000000000, open: 1.081, high: 1.084, low: 1.08, close: 1.0825, volume: 120 },
    ]);
    expect(last(socket, P.ProtoOAGetTrendbarsReq)).toMatchObject({
      period: 9,
      fromTimestamp: 0,
      toTimestamp: 1000,
    });
  });

  it('delivers execution events of its own account only', async () => {
    const { client, socket } = await connect();
    const account = await client.account(7, 'token');
    const seen: number[] = [];
    account.onExecution(event => seen.push(event.executionType));
    const exec = (id: number, type: string) =>
      socket.receive({
        payloadType: P.ProtoOAExecutionEvent,
        payload: { ctidTraderAccountId: id, executionType: type },
      });
    exec(7, 'ORDER_FILLED');
    exec(8, 'ORDER_FILLED');
    expect(seen).toEqual([3]);
  });
});
