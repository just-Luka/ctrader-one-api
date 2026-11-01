import {
  CTraderApiError,
  CTraderConnectionError,
  CTraderError,
  CTraderTimeoutError,
} from './errors.js';
import {
  ENUMS,
  FIELD_META,
  MESSAGE_NAME,
  PAYLOAD_TYPE,
  type MessageMap,
  type MessageName,
  type RequestName,
  type ResponseMap,
} from './generated/messages.js';

export type Environment = 'demo' | 'live';

// The JSON endpoints published in Spotware's Open API docs. They are fixed
// on purpose: the client never connects to a caller-supplied address.
const ENDPOINTS: Readonly<Record<Environment, string>> = {
  demo: 'wss://demo.ctraderapi.com:5036',
  live: 'wss://live.ctraderapi.com:5036',
};

/** The part of the standard WebSocket interface this package uses. */
export interface WebSocketLike {
  onopen: ((event: unknown) => void) | null;
  onmessage: ((event: { data: unknown }) => void) | null;
  onerror: ((event: unknown) => void) | null;
  onclose: ((event: { code?: number; reason?: string }) => void) | null;
  send(data: string): void;
  close(code?: number, reason?: string): void;
}

export interface ConnectionOptions {
  /** Which environment to connect to. Defaults to `demo`. */
  environment?: Environment;
  /**
   * Must be `true` to connect to the live environment, where orders trade
   * real money. Without it, `environment: 'live'` throws.
   */
  allowLive?: boolean;
  /** How long to wait for a response, in milliseconds. Defaults to 15000. */
  requestTimeoutMs?: number;
  /** Heartbeat period in milliseconds. Defaults to 10000, the documented maximum. */
  heartbeatIntervalMs?: number;
  /**
   * Creates the socket. Defaults to the global `WebSocket` (Node 22+,
   * browsers, Deno, Bun). Receives the endpoint URL chosen by `environment`.
   */
  webSocketFactory?: (url: string) => WebSocketLike;
}

export interface CloseInfo {
  code?: number;
  reason?: string;
}

/** A received message with its envelope. */
export interface Envelope<N extends MessageName = MessageName> {
  name: N;
  payloadType: number;
  clientMsgId?: string;
  payload: MessageMap[N];
}

type Handler<N extends MessageName> = (payload: MessageMap[N], envelope: Envelope<N>) => void;

interface Pending {
  resolve: (payload: unknown) => void;
  reject: (error: Error) => void;
  timer: ReturnType<typeof setTimeout>;
}

const ERROR_MESSAGES: ReadonlySet<string> = new Set([
  'ProtoErrorRes',
  'ProtoOAErrorRes',
  'ProtoOAOrderErrorEvent',
]);

/**
 * A JSON-over-WebSocket connection to the cTrader Open API. It matches
 * responses to requests, sends heartbeats and dispatches events.
 */
export class Connection {
  readonly environment: Environment;
  private readonly url: string;
  private readonly requestTimeoutMs: number;
  private readonly heartbeatIntervalMs: number;
  private readonly createSocket: (url: string) => WebSocketLike;

  private socket: WebSocketLike | null = null;
  private opened = false;
  private heartbeat: ReturnType<typeof setInterval> | null = null;
  private counter = 0;
  private readonly idPrefix = randomPrefix();
  private readonly pending = new Map<string, Pending>();
  private readonly handlers = new Map<string, Set<Handler<MessageName>>>();
  private readonly closeHandlers = new Set<(info: CloseInfo) => void>();
  private readonly errorHandlers = new Set<(error: Error) => void>();

  constructor(options: ConnectionOptions = {}) {
    const environment = options.environment ?? 'demo';
    if (environment !== 'demo' && environment !== 'live') {
      throw new CTraderError(`Unknown environment: ${String(environment)}`);
    }
    if (environment === 'live' && options.allowLive !== true) {
      throw new CTraderError(
        'The live environment trades real money. Pass allowLive: true to connect to it.',
      );
    }
    this.environment = environment;
    this.url = ENDPOINTS[environment];
    this.requestTimeoutMs = options.requestTimeoutMs ?? 15000;
    this.heartbeatIntervalMs = options.heartbeatIntervalMs ?? 10000;
    this.createSocket = options.webSocketFactory ?? defaultWebSocketFactory;
  }

  /** True between a successful `connect()` and the socket closing. */
  get isOpen(): boolean {
    return this.opened;
  }

  /** Opens the socket. Resolves once it is ready to send. */
  connect(): Promise<void> {
    if (this.socket) {
      return Promise.reject(new CTraderConnectionError('Connection was already opened'));
    }
    return new Promise<void>((resolve, reject) => {
      let settled = false;
      const socket = this.createSocket(this.url);
      this.socket = socket;

      socket.onopen = () => {
        settled = true;
        this.opened = true;
        this.heartbeat = setInterval(() => this.sendHeartbeat(), this.heartbeatIntervalMs);
        resolve();
      };
      socket.onmessage = event => this.handleMessage(event.data);
      socket.onerror = () => {
        if (!settled) {
          settled = true;
          reject(new CTraderConnectionError(`Could not connect to ${this.url}`));
        }
      };
      socket.onclose = event => {
        const info: CloseInfo = { code: event?.code, reason: event?.reason };
        if (!settled) {
          settled = true;
          reject(new CTraderConnectionError(`Connection to ${this.url} closed before it opened`));
        }
        this.handleClose(info);
      };
    });
  }

  /** Sends a request and resolves with the server's response payload. */
  request<N extends RequestName>(
    name: N,
    payload: MessageMap[N],
    options: { timeoutMs?: number } = {},
  ): Promise<ResponseMap[N]> {
    if (!this.opened || !this.socket) {
      return Promise.reject(new CTraderConnectionError('Connection is not open'));
    }
    const clientMsgId = `${this.idPrefix}-${++this.counter}`;
    const timeoutMs = options.timeoutMs ?? this.requestTimeoutMs;
    const socket = this.socket;

    return new Promise<ResponseMap[N]>((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(clientMsgId);
        reject(new CTraderTimeoutError(`${name} got no response within ${timeoutMs} ms`));
      }, timeoutMs);
      this.pending.set(clientMsgId, {
        resolve: resolve as (payload: unknown) => void,
        reject,
        timer,
      });
      try {
        socket.send(JSON.stringify({ clientMsgId, payloadType: PAYLOAD_TYPE[name], payload }));
      } catch {
        clearTimeout(timer);
        this.pending.delete(clientMsgId);
        reject(new CTraderConnectionError(`Could not send ${name}`));
      }
    });
  }

  /** Listens for a message type, whether or not it answers a request. */
  on<N extends MessageName>(name: N, handler: Handler<N>): () => void {
    let set = this.handlers.get(name);
    if (!set) {
      set = new Set();
      this.handlers.set(name, set);
    }
    const stored = handler as unknown as Handler<MessageName>;
    set.add(stored);
    return () => {
      set.delete(stored);
    };
  }

  /** Called once when the socket closes, for any reason. */
  onClose(handler: (info: CloseInfo) => void): () => void {
    this.closeHandlers.add(handler);
    return () => {
      this.closeHandlers.delete(handler);
    };
  }

  /** Called for messages that cannot be read and for throwing handlers. */
  onError(handler: (error: Error) => void): () => void {
    this.errorHandlers.add(handler);
    return () => {
      this.errorHandlers.delete(handler);
    };
  }

  /** Closes the socket. Requests still waiting are rejected. */
  close(): void {
    const socket = this.socket;
    if (!socket) return;
    try {
      socket.close(1000, 'client closed');
    } catch {
      // The socket was already closing; handleClose still runs below.
    }
    this.handleClose({ code: 1000, reason: 'client closed' });
  }

  private sendHeartbeat(): void {
    if (!this.opened || !this.socket) return;
    try {
      this.socket.send(
        JSON.stringify({ payloadType: PAYLOAD_TYPE.ProtoHeartbeatEvent, payload: {} }),
      );
    } catch {
      // A failed heartbeat means the socket is going away; onclose reports it.
    }
  }

  private handleMessage(data: unknown): void {
    if (typeof data !== 'string') {
      this.emitError(new CTraderError('Received a non-text frame on the JSON endpoint'));
      return;
    }
    let frame: unknown;
    try {
      frame = JSON.parse(data);
    } catch {
      this.emitError(new CTraderError('Received a frame that is not valid JSON'));
      return;
    }
    if (typeof frame !== 'object' || frame === null || Array.isArray(frame)) {
      this.emitError(new CTraderError('Received a frame that is not a JSON object'));
      return;
    }
    const { payloadType, clientMsgId, payload } = frame as Record<string, unknown>;
    if (typeof payloadType !== 'number') {
      this.emitError(new CTraderError('Received a frame without a numeric payloadType'));
      return;
    }
    const name = MESSAGE_NAME[payloadType];
    const id = typeof clientMsgId === 'string' ? clientMsgId : undefined;
    const body = name ? normalize(name, payload ?? {}) : (payload ?? {});

    const waiting = id === undefined ? undefined : this.pending.get(id);
    if (waiting && id !== undefined) {
      clearTimeout(waiting.timer);
      this.pending.delete(id);
      if (name && ERROR_MESSAGES.has(name)) waiting.reject(toApiError(name, body));
      else waiting.resolve(body);
    }

    if (!name) return;
    const set = this.handlers.get(name);
    if (!set) return;
    const envelope = { name, payloadType, clientMsgId: id, payload: body } as Envelope;
    for (const handler of [...set]) {
      try {
        handler(envelope.payload, envelope);
      } catch (error) {
        this.emitError(error instanceof Error ? error : new CTraderError('A handler threw'));
      }
    }
  }

  private handleClose(info: CloseInfo): void {
    if (!this.socket) return;
    const socket = this.socket;
    this.socket = null;
    this.opened = false;
    socket.onopen = socket.onmessage = socket.onerror = socket.onclose = null;
    if (this.heartbeat) {
      clearInterval(this.heartbeat);
      this.heartbeat = null;
    }
    for (const [id, waiting] of this.pending) {
      clearTimeout(waiting.timer);
      waiting.reject(new CTraderConnectionError('Connection closed before a response arrived'));
      this.pending.delete(id);
    }
    for (const handler of [...this.closeHandlers]) {
      try {
        handler(info);
      } catch (error) {
        this.emitError(error instanceof Error ? error : new CTraderError('A handler threw'));
      }
    }
  }

  private emitError(error: Error): void {
    for (const handler of [...this.errorHandlers]) {
      try {
        handler(error);
      } catch {
        // An error handler that throws has nowhere further to report to.
      }
    }
  }
}

function defaultWebSocketFactory(url: string): WebSocketLike {
  const Ctor = (globalThis as { WebSocket?: new (url: string) => WebSocketLike }).WebSocket;
  if (!Ctor) {
    throw new CTraderConnectionError(
      'No global WebSocket found. Use Node 22 or newer, or pass webSocketFactory.',
    );
  }
  return new Ctor(url);
}

function randomPrefix(): string {
  const bytes = new Uint8Array(4);
  globalThis.crypto.getRandomValues(bytes);
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
}

function toApiError(name: string, payload: unknown): CTraderApiError {
  const body = (payload ?? {}) as Record<string, unknown>;
  const code = typeof body.errorCode === 'string' ? body.errorCode : 'UNKNOWN_ERROR';
  const description = typeof body.description === 'string' ? body.description : undefined;
  return new CTraderApiError(code, description, name, {
    retryAfter: typeof body.retryAfter === 'number' ? body.retryAfter : undefined,
    maintenanceEndTimestamp:
      typeof body.maintenanceEndTimestamp === 'number' ? body.maintenanceEndTimestamp : undefined,
  });
}

/**
 * Makes a JSON payload match the generated types: enum fields sent as names
 * become numbers and 64-bit integers sent as strings become numbers. Only
 * the fields listed in the generated metadata are touched.
 */
export function normalize(type: string, value: unknown): unknown {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return value;
  const meta = FIELD_META[type];
  if (!meta) return value;
  const record = value as Record<string, unknown>;
  for (const field of Object.keys(meta)) {
    if (!Object.hasOwn(record, field)) continue;
    const [kind, ref] = meta[field]!;
    const current = record[field];
    record[field] = Array.isArray(current)
      ? current.map(item => convert(kind, ref, item))
      : convert(kind, ref, current);
  }
  return record;
}

function convert(kind: 'e' | 'm' | 'l', ref: string | undefined, value: unknown): unknown {
  if (kind === 'm') return ref ? normalize(ref, value) : value;
  if (typeof value !== 'string') return value;
  if (kind === 'l') {
    if (!/^-?\d+$/.test(value)) return value;
    const parsed = Number(value);
    return Number.isSafeInteger(parsed) ? parsed : value;
  }
  const members = ref ? ENUMS[ref] : undefined;
  return members && Object.hasOwn(members, value) ? members[value] : value;
}
