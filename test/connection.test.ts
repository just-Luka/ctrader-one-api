import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  Connection,
  CTraderApiError,
  CTraderConnectionError,
  CTraderTimeoutError,
  PAYLOAD_TYPE,
  ProtoOAExecutionType,
  ProtoOATradeSide,
} from '../src/index.js';
import { fakeFactory } from './fake-socket.js';

async function open(options = {}) {
  const fake = fakeFactory();
  const connection = new Connection({ webSocketFactory: fake.factory, ...options });
  const ready = connection.connect();
  fake.socket.open();
  await ready;
  return { connection, socket: fake.socket };
}

afterEach(() => vi.useRealTimers());

describe('Connection', () => {
  it('connects to the demo JSON endpoint by default', async () => {
    const { connection, socket } = await open();
    expect(socket.url).toBe('wss://demo.ctraderapi.com:5036');
    expect(connection.isOpen).toBe(true);
    connection.close();
  });

  it('refuses the live environment unless allowLive is set', () => {
    expect(() => new Connection({ environment: 'live' })).toThrow(/allowLive/);
    const fake = fakeFactory();
    const live = new Connection({
      environment: 'live',
      allowLive: true,
      webSocketFactory: fake.factory,
    });
    void live.connect();
    expect(fake.socket.url).toBe('wss://live.ctraderapi.com:5036');
  });

  it('rejects an unknown environment', () => {
    expect(() => new Connection({ environment: 'staging' as never })).toThrow(/environment/);
  });

  it('matches a response to its request by clientMsgId', async () => {
    const { connection, socket } = await open();
    const first = connection.request('ProtoOAVersionReq', {});
    const second = connection.request('ProtoOAVersionReq', {});
    const [a, b] = socket.requests;
    expect(a!.payloadType).toBe(2104);
    expect(a!.clientMsgId).not.toBe(b!.clientMsgId);
    socket.reply(b!, PAYLOAD_TYPE.ProtoOAVersionRes, { version: 'second' });
    socket.reply(a!, PAYLOAD_TYPE.ProtoOAVersionRes, { version: 'first' });
    expect((await first).version).toBe('first');
    expect((await second).version).toBe('second');
  });

  it('rejects with the server error code', async () => {
    const { connection, socket } = await open();
    const pending = connection.request('ProtoOAApplicationAuthReq', {
      clientId: 'x',
      clientSecret: 'y',
    });
    socket.reply(socket.requests[0]!, PAYLOAD_TYPE.ProtoOAErrorRes, {
      errorCode: 'CH_CLIENT_AUTH_FAILURE',
      description: 'clientId or clientSecret is incorrect',
      retryAfter: 3,
    });
    const error = await pending.catch(e => e);
    expect(error).toBeInstanceOf(CTraderApiError);
    expect(error.code).toBe('CH_CLIENT_AUTH_FAILURE');
    expect(error.retryAfter).toBe(3);
    expect(error.message).toContain('incorrect');
  });

  it('rejects an order request answered by an order error event', async () => {
    const { connection, socket } = await open();
    const pending = connection.request('ProtoOACancelOrderReq', {
      ctidTraderAccountId: 1,
      orderId: 9,
    });
    socket.reply(socket.requests[0]!, PAYLOAD_TYPE.ProtoOAOrderErrorEvent, {
      ctidTraderAccountId: 1,
      errorCode: 'MARKET_CLOSED',
    });
    await expect(pending).rejects.toMatchObject({ code: 'MARKET_CLOSED' });
  });

  it('times out when no response arrives', async () => {
    vi.useFakeTimers();
    const { connection } = await open({ requestTimeoutMs: 500 });
    const pending = connection.request('ProtoOAVersionReq', {});
    const check = expect(pending).rejects.toBeInstanceOf(CTraderTimeoutError);
    await vi.advanceTimersByTimeAsync(501);
    await check;
  });

  it('rejects waiting requests and reports the close when the socket drops', async () => {
    const { connection, socket } = await open();
    const closed = vi.fn();
    connection.onClose(closed);
    const pending = connection.request('ProtoOAVersionReq', {});
    socket.drop(1006, 'gone');
    await expect(pending).rejects.toBeInstanceOf(CTraderConnectionError);
    expect(closed).toHaveBeenCalledWith({ code: 1006, reason: 'gone' });
    expect(connection.isOpen).toBe(false);
    await expect(connection.request('ProtoOAVersionReq', {})).rejects.toBeInstanceOf(
      CTraderConnectionError,
    );
  });

  it('fails connect() when the socket closes before opening', async () => {
    const fake = fakeFactory();
    const connection = new Connection({ webSocketFactory: fake.factory });
    const ready = connection.connect();
    fake.socket.drop();
    await expect(ready).rejects.toBeInstanceOf(CTraderConnectionError);
  });

  it('sends a heartbeat on the configured interval and stops after close', async () => {
    vi.useFakeTimers();
    const { connection, socket } = await open({ heartbeatIntervalMs: 1000 });
    await vi.advanceTimersByTimeAsync(3100);
    expect(socket.sent.filter(f => f.payloadType === 51)).toHaveLength(3);
    connection.close();
    expect(socket.closed).toBe(true);
    await vi.advanceTimersByTimeAsync(5000);
    expect(socket.sent.filter(f => f.payloadType === 51)).toHaveLength(3);
  });

  it('dispatches events to listeners and lets them unsubscribe', async () => {
    const { connection, socket } = await open();
    const seen: number[] = [];
    const off = connection.on('ProtoOASpotEvent', event => seen.push(event.bid ?? 0));
    socket.receive({
      payloadType: PAYLOAD_TYPE.ProtoOASpotEvent,
      payload: { ctidTraderAccountId: 1, symbolId: 1, bid: 123000 },
    });
    off();
    socket.receive({
      payloadType: PAYLOAD_TYPE.ProtoOASpotEvent,
      payload: { ctidTraderAccountId: 1, symbolId: 1, bid: 124000 },
    });
    expect(seen).toEqual([123000]);
  });

  it('turns enum names and 64-bit strings into numbers, including nested ones', async () => {
    const { connection, socket } = await open();
    const events: any[] = [];
    connection.on('ProtoOAExecutionEvent', event => events.push(event));
    socket.receive({
      payloadType: PAYLOAD_TYPE.ProtoOAExecutionEvent,
      payload: {
        ctidTraderAccountId: '42',
        executionType: 'ORDER_FILLED',
        position: {
          positionId: '9007199254740993',
          tradeData: { symbolId: '1', volume: '1000', tradeSide: 'SELL' },
          positionStatus: 1,
          swap: 0,
        },
      },
    });
    const event = events[0];
    expect(event.ctidTraderAccountId).toBe(42);
    expect(event.executionType).toBe(ProtoOAExecutionType.ORDER_FILLED);
    expect(event.position.tradeData.volume).toBe(1000);
    expect(event.position.tradeData.tradeSide).toBe(ProtoOATradeSide.SELL);
    // Too large for a JavaScript number, so it is left as the exact string.
    expect(event.position.positionId).toBe('9007199254740993');
  });

  it('reports unreadable frames without throwing', async () => {
    const { connection, socket } = await open();
    const errors: string[] = [];
    connection.onError(error => errors.push(error.message));
    socket.receive('not json');
    socket.receive('[1,2]');
    socket.receive({ payload: {} });
    socket.onmessage?.({ data: new Uint8Array(2) });
    expect(errors).toHaveLength(4);
  });

  it('is not affected by __proto__ keys in a payload', async () => {
    const { connection, socket } = await open();
    const pending = connection.request('ProtoOAVersionReq', {});
    socket.receive(
      `{"clientMsgId":"${socket.requests[0]!.clientMsgId}","payloadType":2105,` +
        `"payload":{"version":"1","__proto__":{"polluted":true},"constructor":{"prototype":{"polluted":true}}}}`,
    );
    await pending;
    expect(({} as any).polluted).toBeUndefined();
  });

  it('keeps going when a listener throws and reports it', async () => {
    const { connection, socket } = await open();
    const errors: Error[] = [];
    const second = vi.fn();
    connection.onError(error => errors.push(error));
    connection.on('ProtoOASpotEvent', () => {
      throw new Error('boom');
    });
    connection.on('ProtoOASpotEvent', second);
    socket.receive({ payloadType: PAYLOAD_TYPE.ProtoOASpotEvent, payload: { symbolId: 1 } });
    expect(second).toHaveBeenCalledOnce();
    expect(errors[0]!.message).toBe('boom');
  });
});
