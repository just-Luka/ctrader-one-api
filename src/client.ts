import { Connection, type CloseInfo, type ConnectionOptions } from './connection.js';
import { CTraderError } from './errors.js';
import {
  ProtoOAOrderType,
  ProtoOATradeSide,
  type MessageMap,
  type ProtoOACtidTraderAccount,
  type ProtoOAExecutionEvent,
  type ProtoOALightSymbol,
  type ProtoOANewOrderReq,
  type ProtoOAOrder,
  type ProtoOAPosition,
  type ProtoOASpotEvent,
  type ProtoOASymbol,
  type ProtoOATrader,
  type ProtoOATrendbar,
  type ProtoOATrendbarPeriod,
  type RequestName,
  type ResponseMap,
} from './generated/messages.js';
import {
  moneyFromProtocol,
  priceFromProtocol,
  priceToProtocol,
  volumeToProtocol,
} from './units.js';

export interface ClientOptions extends ConnectionOptions {
  /** Client ID of your Open API application. */
  clientId: string;
  /** Client secret of your Open API application. */
  clientSecret: string;
}

export type Side = 'BUY' | 'SELL';

/** Options shared by every order helper. Prices are real prices, volume is in units. */
export interface OrderOptions {
  symbolId: number;
  side: Side;
  /** Volume in units of the symbol (10000 for 0.1 lot of a forex pair). */
  volume: number;
  /** Absolute stop loss price. Not accepted on market orders; use `relativeStopLoss`. */
  stopLoss?: number;
  /** Absolute take profit price. Not accepted on market orders; use `relativeTakeProfit`. */
  takeProfit?: number;
  /** Stop loss as a price distance from the entry, for example 0.0020. */
  relativeStopLoss?: number;
  /** Take profit as a price distance from the entry, for example 0.0040. */
  relativeTakeProfit?: number;
  label?: string;
  comment?: string;
}

export interface Quote {
  symbolId: number;
  /** Bid price, when this update carried one. */
  bid?: number;
  /** Ask price, when this update carried one. */
  ask?: number;
  /** Unix time in milliseconds, when timestamps were requested. */
  timestamp?: number;
}

export interface Bar {
  /** Open time as Unix milliseconds. */
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  /** Volume in ticks. */
  volume: number;
}

/** Messages whose payload names an account, minus that field. */
type AccountRequest = {
  [N in RequestName]: MessageMap[N] extends { ctidTraderAccountId: number } ? N : never;
}[RequestName];

/**
 * An authenticated application session. Create one with
 * `CTraderClient.connect()`, then open accounts with `account()`.
 */
export class CTraderClient {
  private constructor(readonly connection: Connection) {}

  /** Connects and authenticates the application. Connects to demo unless told otherwise. */
  static async connect(options: ClientOptions): Promise<CTraderClient> {
    const { clientId, clientSecret, ...connectionOptions } = options;
    if (!clientId || !clientSecret) {
      throw new CTraderError('clientId and clientSecret are required');
    }
    const connection = new Connection(connectionOptions);
    await connection.connect();
    try {
      await connection.request('ProtoOAApplicationAuthReq', { clientId, clientSecret });
    } catch (error) {
      connection.close();
      throw error;
    }
    return new CTraderClient(connection);
  }

  /** Version of the Open API server. */
  async version(): Promise<string> {
    const res = await this.connection.request('ProtoOAVersionReq', {});
    return res.version;
  }

  /** Lists the trading accounts an access token was granted for. */
  async accounts(accessToken: string): Promise<ProtoOACtidTraderAccount[]> {
    const res = await this.connection.request('ProtoOAGetAccountListByAccessTokenReq', {
      accessToken,
    });
    return res.ctidTraderAccount ?? [];
  }

  /** Authenticates one trading account on this connection and returns a handle to it. */
  async account(ctidTraderAccountId: number, accessToken: string): Promise<Account> {
    await this.connection.request('ProtoOAAccountAuthReq', { ctidTraderAccountId, accessToken });
    return new Account(this.connection, ctidTraderAccountId);
  }

  /** Called once when the connection closes. */
  onClose(handler: (info: CloseInfo) => void): () => void {
    return this.connection.onClose(handler);
  }

  close(): void {
    this.connection.close();
  }
}

/** One authenticated trading account. */
export class Account {
  constructor(
    private readonly connection: Connection,
    readonly id: number,
  ) {}

  /** Sends any account-level request; the account id is filled in. */
  request<N extends AccountRequest>(
    name: N,
    payload: Omit<MessageMap[N], 'ctidTraderAccountId'>,
  ): Promise<ResponseMap[N]> {
    const full = { ...payload, ctidTraderAccountId: this.id } as unknown as MessageMap[N];
    return this.connection.request(name, full);
  }

  /** Account details: balance, leverage, currency asset and so on, in protocol units. */
  async trader(): Promise<ProtoOATrader> {
    return (await this.request('ProtoOATraderReq', {})).trader;
  }

  /** Account balance in the deposit currency. */
  async balance(): Promise<number> {
    const trader = await this.trader();
    return moneyFromProtocol(trader.balance, trader.moneyDigits);
  }

  /** All symbols of the account, in their light form (id and name). */
  async symbols(): Promise<ProtoOALightSymbol[]> {
    return (await this.request('ProtoOASymbolsListReq', {})).symbol ?? [];
  }

  /** Full details of the given symbols: digits, volume limits, trading hours. */
  async symbolDetails(symbolIds: number[]): Promise<ProtoOASymbol[]> {
    return (await this.request('ProtoOASymbolByIdReq', { symbolId: symbolIds })).symbol ?? [];
  }

  /** Open positions, in protocol units. */
  async positions(): Promise<ProtoOAPosition[]> {
    return (await this.request('ProtoOAReconcileReq', {})).position ?? [];
  }

  /** Pending orders, in protocol units. */
  async orders(): Promise<ProtoOAOrder[]> {
    return (await this.request('ProtoOAReconcileReq', {})).order ?? [];
  }

  /**
   * Streams quotes for the given symbols. Prices are converted to real
   * prices. Resolves with a function that stops the stream.
   */
  async subscribeQuotes(
    symbolIds: number[],
    handler: (quote: Quote, event: ProtoOASpotEvent) => void,
  ): Promise<() => Promise<void>> {
    const wanted = new Set(symbolIds);
    const off = this.connection.on('ProtoOASpotEvent', event => {
      if (event.ctidTraderAccountId !== this.id || !wanted.has(event.symbolId)) return;
      handler(
        {
          symbolId: event.symbolId,
          bid: event.bid === undefined ? undefined : priceFromProtocol(event.bid),
          ask: event.ask === undefined ? undefined : priceFromProtocol(event.ask),
          timestamp: event.timestamp,
        },
        event,
      );
    });
    try {
      await this.request('ProtoOASubscribeSpotsReq', {
        symbolId: symbolIds,
        subscribeToSpotTimestamp: true,
      });
    } catch (error) {
      off();
      throw error;
    }
    return async () => {
      off();
      await this.request('ProtoOAUnsubscribeSpotsReq', { symbolId: symbolIds });
    };
  }

  /** Historical bars with real prices, oldest first. */
  async bars(options: {
    symbolId: number;
    period: ProtoOATrendbarPeriod;
    /** Start of the range, Unix milliseconds. */
    from: number;
    /** End of the range, Unix milliseconds. */
    to: number;
    count?: number;
  }): Promise<Bar[]> {
    const res = await this.request('ProtoOAGetTrendbarsReq', {
      symbolId: options.symbolId,
      period: options.period,
      fromTimestamp: options.from,
      toTimestamp: options.to,
      count: options.count,
    });
    return (res.trendbar ?? []).map(toBar);
  }

  /**
   * Sends a market order. Resolves with the first execution event, which is
   * normally ORDER_ACCEPTED; the fill arrives through `onExecution`.
   */
  marketOrder(options: OrderOptions): Promise<ProtoOAExecutionEvent> {
    if (options.stopLoss !== undefined || options.takeProfit !== undefined) {
      return Promise.reject(
        new CTraderError(
          'Market orders take relativeStopLoss and relativeTakeProfit, not absolute prices',
        ),
      );
    }
    return this.newOrder(options, { orderType: ProtoOAOrderType.MARKET });
  }

  /** Places a limit order at `price`. */
  limitOrder(options: OrderOptions & { price: number }): Promise<ProtoOAExecutionEvent> {
    return this.newOrder(options, {
      orderType: ProtoOAOrderType.LIMIT,
      limitPrice: options.price,
    });
  }

  /** Places a stop order at `price`. */
  stopOrder(options: OrderOptions & { price: number }): Promise<ProtoOAExecutionEvent> {
    return this.newOrder(options, { orderType: ProtoOAOrderType.STOP, stopPrice: options.price });
  }

  /** Cancels a pending order. */
  cancelOrder(orderId: number): Promise<ProtoOAExecutionEvent> {
    return this.request('ProtoOACancelOrderReq', { orderId });
  }

  /**
   * Closes a position. Without `volume` (in units) the whole position is
   * closed, which costs one extra request to read its size.
   */
  async closePosition(positionId: number, volume?: number): Promise<ProtoOAExecutionEvent> {
    let protocolVolume: number;
    if (volume === undefined) {
      const position = (await this.positions()).find(p => p.positionId === positionId);
      if (!position) throw new CTraderError(`Position ${positionId} is not open on this account`);
      protocolVolume = position.tradeData.volume;
    } else {
      protocolVolume = toProtocolVolume(volume);
    }
    return this.request('ProtoOAClosePositionReq', { positionId, volume: protocolVolume });
  }

  /** Sets or clears the stop loss and take profit of a position (absolute prices). */
  amendPosition(
    positionId: number,
    protection: { stopLoss?: number; takeProfit?: number; trailingStopLoss?: boolean },
  ): Promise<ProtoOAExecutionEvent> {
    return this.request('ProtoOAAmendPositionSLTPReq', { positionId, ...protection });
  }

  /** Listens for every execution event of this account: accepts, fills, cancels, rejects. */
  onExecution(handler: (event: ProtoOAExecutionEvent) => void): () => void {
    return this.connection.on('ProtoOAExecutionEvent', event => {
      if (event.ctidTraderAccountId === this.id) handler(event);
    });
  }

  private newOrder(
    options: OrderOptions,
    extra: Pick<ProtoOANewOrderReq, 'orderType' | 'limitPrice' | 'stopPrice'>,
  ): Promise<ProtoOAExecutionEvent> {
    let volume: number;
    try {
      volume = toProtocolVolume(options.volume);
    } catch (error) {
      return Promise.reject(error);
    }
    if (options.side !== 'BUY' && options.side !== 'SELL') {
      return Promise.reject(new CTraderError('side must be BUY or SELL'));
    }
    return this.request('ProtoOANewOrderReq', {
      ...extra,
      symbolId: options.symbolId,
      tradeSide: ProtoOATradeSide[options.side],
      volume,
      stopLoss: options.stopLoss,
      takeProfit: options.takeProfit,
      relativeStopLoss: toRelative(options.relativeStopLoss),
      relativeTakeProfit: toRelative(options.relativeTakeProfit),
      label: options.label,
      comment: options.comment,
    });
  }
}

function toProtocolVolume(units: number): number {
  if (typeof units !== 'number' || !Number.isFinite(units) || units <= 0) {
    throw new CTraderError('volume must be a positive number of units');
  }
  return volumeToProtocol(units);
}

function toRelative(distance: number | undefined): number | undefined {
  return distance === undefined ? undefined : priceToProtocol(distance);
}

function toBar(bar: ProtoOATrendbar): Bar {
  const low = bar.low ?? 0;
  return {
    time: (bar.utcTimestampInMinutes ?? 0) * 60000,
    open: priceFromProtocol(low + (bar.deltaOpen ?? 0)),
    high: priceFromProtocol(low + (bar.deltaHigh ?? 0)),
    low: priceFromProtocol(low),
    close: priceFromProtocol(low + (bar.deltaClose ?? 0)),
    volume: bar.volume,
  };
}
