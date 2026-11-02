import type { WebSocketLike } from '../src/index.js';

/** An in-memory socket: records what is sent and lets tests push frames in. */
export class FakeSocket implements WebSocketLike {
  onopen: ((event: unknown) => void) | null = null;
  onmessage: ((event: { data: unknown }) => void) | null = null;
  onerror: ((event: unknown) => void) | null = null;
  onclose: ((event: { code?: number; reason?: string }) => void) | null = null;
  readonly sent: Array<{ clientMsgId?: string; payloadType: number; payload: any }> = [];
  closed = false;
  /** Answers every request automatically when set. */
  responder: ((frame: { clientMsgId?: string; payloadType: number; payload: any }) => void) | null =
    null;

  constructor(readonly url: string) {}

  send(data: string): void {
    const frame = JSON.parse(data);
    this.sent.push(frame);
    this.responder?.(frame);
  }

  close(): void {
    this.closed = true;
  }

  open(): void {
    this.onopen?.({});
  }

  receive(frame: unknown): void {
    this.onmessage?.({ data: typeof frame === 'string' ? frame : JSON.stringify(frame) });
  }

  /** Replies to a sent frame with the given payload type and payload. */
  reply(to: { clientMsgId?: string }, payloadType: number, payload: unknown = {}): void {
    this.receive({ clientMsgId: to.clientMsgId, payloadType, payload });
  }

  drop(code = 1006, reason = ''): void {
    this.onclose?.({ code, reason });
  }

  /** Requests sent so far, without heartbeats. */
  get requests() {
    return this.sent.filter(f => f.payloadType !== 51);
  }
}

/** A factory that remembers the socket it created. */
export function fakeFactory() {
  const state: { socket?: FakeSocket } = {};
  const factory = (url: string) => {
    state.socket = new FakeSocket(url);
    return state.socket;
  };
  return { factory, get socket() { return state.socket!; } };
}
