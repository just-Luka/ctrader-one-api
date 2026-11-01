/** Base class for every error this package throws. */
export class CTraderError extends Error {
  override name = 'CTraderError';
}

/** The server answered a request with an error message. */
export class CTraderApiError extends CTraderError {
  override name = 'CTraderApiError';
  /** Error code name, for example `CH_CLIENT_AUTH_FAILURE` or `MARKET_CLOSED`. */
  readonly code: string;
  /** Name of the message that carried the error. */
  readonly messageName: string;
  /** Seconds until a rate-limited request type is unlocked again. */
  readonly retryAfter?: number;
  /** Unix time in seconds when the current maintenance ends. */
  readonly maintenanceEndTimestamp?: number;

  constructor(
    code: string,
    description: string | undefined,
    messageName: string,
    extra: { retryAfter?: number; maintenanceEndTimestamp?: number } = {},
  ) {
    super(description ? `${code}: ${description}` : code);
    this.code = code;
    this.messageName = messageName;
    this.retryAfter = extra.retryAfter;
    this.maintenanceEndTimestamp = extra.maintenanceEndTimestamp;
  }
}

/** No response arrived within the request timeout. */
export class CTraderTimeoutError extends CTraderError {
  override name = 'CTraderTimeoutError';
}

/** The connection is not open, failed to open, or closed mid-request. */
export class CTraderConnectionError extends CTraderError {
  override name = 'CTraderConnectionError';
}
