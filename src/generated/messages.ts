// GENERATED FILE. Do not edit by hand; run `npm run generate`.
// Source: the cTrader Open API proto files in protos/, published by
// Spotware Systems Ltd. under the MIT licence (see protos/LICENSE).

/** --- INTENSIVE COMMANDS 1 - 49 --- COMMON API 50 - 69 */
export const ProtoPayloadType = {
  PROTO_MESSAGE: 5,
  ERROR_RES: 50,
  HEARTBEAT_EVENT: 51,
} as const;
export type ProtoPayloadType = (typeof ProtoPayloadType)[keyof typeof ProtoPayloadType];

/** COMMON error codes 1 - 99 */
export const ProtoErrorCode = {
  /** Generic error. */
  UNKNOWN_ERROR: 1,
  /** Message is not supported. Wrong message. */
  UNSUPPORTED_MESSAGE: 2,
  /** Generic error.  Usually used when input value is not correct. */
  INVALID_REQUEST: 3,
  /** Deal execution is reached timeout and rejected. */
  TIMEOUT_ERROR: 5,
  /** Generic error for requests by id. */
  ENTITY_NOT_FOUND: 6,
  /** Connection to Server is lost or not supported. */
  CANT_ROUTE_REQUEST: 7,
  /** Message is too large. */
  FRAME_TOO_LONG: 8,
  /** Market is closed. */
  MARKET_CLOSED: 9,
  /** Order is blocked (e.g. under execution) and change cannot be applied. */
  CONCURRENT_MODIFICATION: 10,
  /** Message is blocked by server or rate limit is reached. */
  BLOCKED_PAYLOAD_TYPE: 11,
} as const;
export type ProtoErrorCode = (typeof ProtoErrorCode)[keyof typeof ProtoErrorCode];

export const ProtoOAPayloadType = {
  PROTO_OA_APPLICATION_AUTH_REQ: 2100,
  PROTO_OA_APPLICATION_AUTH_RES: 2101,
  PROTO_OA_ACCOUNT_AUTH_REQ: 2102,
  PROTO_OA_ACCOUNT_AUTH_RES: 2103,
  PROTO_OA_VERSION_REQ: 2104,
  PROTO_OA_VERSION_RES: 2105,
  PROTO_OA_NEW_ORDER_REQ: 2106,
  PROTO_OA_TRAILING_SL_CHANGED_EVENT: 2107,
  PROTO_OA_CANCEL_ORDER_REQ: 2108,
  PROTO_OA_AMEND_ORDER_REQ: 2109,
  PROTO_OA_AMEND_POSITION_SLTP_REQ: 2110,
  PROTO_OA_CLOSE_POSITION_REQ: 2111,
  PROTO_OA_ASSET_LIST_REQ: 2112,
  PROTO_OA_ASSET_LIST_RES: 2113,
  PROTO_OA_SYMBOLS_LIST_REQ: 2114,
  PROTO_OA_SYMBOLS_LIST_RES: 2115,
  PROTO_OA_SYMBOL_BY_ID_REQ: 2116,
  PROTO_OA_SYMBOL_BY_ID_RES: 2117,
  PROTO_OA_SYMBOLS_FOR_CONVERSION_REQ: 2118,
  PROTO_OA_SYMBOLS_FOR_CONVERSION_RES: 2119,
  PROTO_OA_SYMBOL_CHANGED_EVENT: 2120,
  PROTO_OA_TRADER_REQ: 2121,
  PROTO_OA_TRADER_RES: 2122,
  PROTO_OA_TRADER_UPDATE_EVENT: 2123,
  PROTO_OA_RECONCILE_REQ: 2124,
  PROTO_OA_RECONCILE_RES: 2125,
  PROTO_OA_EXECUTION_EVENT: 2126,
  PROTO_OA_SUBSCRIBE_SPOTS_REQ: 2127,
  PROTO_OA_SUBSCRIBE_SPOTS_RES: 2128,
  PROTO_OA_UNSUBSCRIBE_SPOTS_REQ: 2129,
  PROTO_OA_UNSUBSCRIBE_SPOTS_RES: 2130,
  PROTO_OA_SPOT_EVENT: 2131,
  PROTO_OA_ORDER_ERROR_EVENT: 2132,
  PROTO_OA_DEAL_LIST_REQ: 2133,
  PROTO_OA_DEAL_LIST_RES: 2134,
  PROTO_OA_SUBSCRIBE_LIVE_TRENDBAR_REQ: 2135,
  PROTO_OA_UNSUBSCRIBE_LIVE_TRENDBAR_REQ: 2136,
  PROTO_OA_GET_TRENDBARS_REQ: 2137,
  PROTO_OA_GET_TRENDBARS_RES: 2138,
  PROTO_OA_EXPECTED_MARGIN_REQ: 2139,
  PROTO_OA_EXPECTED_MARGIN_RES: 2140,
  PROTO_OA_MARGIN_CHANGED_EVENT: 2141,
  PROTO_OA_ERROR_RES: 2142,
  PROTO_OA_CASH_FLOW_HISTORY_LIST_REQ: 2143,
  PROTO_OA_CASH_FLOW_HISTORY_LIST_RES: 2144,
  PROTO_OA_GET_TICKDATA_REQ: 2145,
  PROTO_OA_GET_TICKDATA_RES: 2146,
  PROTO_OA_ACCOUNTS_TOKEN_INVALIDATED_EVENT: 2147,
  PROTO_OA_CLIENT_DISCONNECT_EVENT: 2148,
  PROTO_OA_GET_ACCOUNTS_BY_ACCESS_TOKEN_REQ: 2149,
  PROTO_OA_GET_ACCOUNTS_BY_ACCESS_TOKEN_RES: 2150,
  PROTO_OA_GET_CTID_PROFILE_BY_TOKEN_REQ: 2151,
  PROTO_OA_GET_CTID_PROFILE_BY_TOKEN_RES: 2152,
  PROTO_OA_ASSET_CLASS_LIST_REQ: 2153,
  PROTO_OA_ASSET_CLASS_LIST_RES: 2154,
  PROTO_OA_DEPTH_EVENT: 2155,
  PROTO_OA_SUBSCRIBE_DEPTH_QUOTES_REQ: 2156,
  PROTO_OA_SUBSCRIBE_DEPTH_QUOTES_RES: 2157,
  PROTO_OA_UNSUBSCRIBE_DEPTH_QUOTES_REQ: 2158,
  PROTO_OA_UNSUBSCRIBE_DEPTH_QUOTES_RES: 2159,
  PROTO_OA_SYMBOL_CATEGORY_REQ: 2160,
  PROTO_OA_SYMBOL_CATEGORY_RES: 2161,
  PROTO_OA_ACCOUNT_LOGOUT_REQ: 2162,
  PROTO_OA_ACCOUNT_LOGOUT_RES: 2163,
  PROTO_OA_ACCOUNT_DISCONNECT_EVENT: 2164,
  PROTO_OA_SUBSCRIBE_LIVE_TRENDBAR_RES: 2165,
  PROTO_OA_UNSUBSCRIBE_LIVE_TRENDBAR_RES: 2166,
  PROTO_OA_MARGIN_CALL_LIST_REQ: 2167,
  PROTO_OA_MARGIN_CALL_LIST_RES: 2168,
  PROTO_OA_MARGIN_CALL_UPDATE_REQ: 2169,
  PROTO_OA_MARGIN_CALL_UPDATE_RES: 2170,
  PROTO_OA_MARGIN_CALL_UPDATE_EVENT: 2171,
  PROTO_OA_MARGIN_CALL_TRIGGER_EVENT: 2172,
  PROTO_OA_REFRESH_TOKEN_REQ: 2173,
  PROTO_OA_REFRESH_TOKEN_RES: 2174,
  PROTO_OA_ORDER_LIST_REQ: 2175,
  PROTO_OA_ORDER_LIST_RES: 2176,
  PROTO_OA_GET_DYNAMIC_LEVERAGE_REQ: 2177,
  PROTO_OA_GET_DYNAMIC_LEVERAGE_RES: 2178,
  PROTO_OA_DEAL_LIST_BY_POSITION_ID_REQ: 2179,
  PROTO_OA_DEAL_LIST_BY_POSITION_ID_RES: 2180,
  PROTO_OA_ORDER_DETAILS_REQ: 2181,
  PROTO_OA_ORDER_DETAILS_RES: 2182,
  PROTO_OA_ORDER_LIST_BY_POSITION_ID_REQ: 2183,
  PROTO_OA_ORDER_LIST_BY_POSITION_ID_RES: 2184,
  PROTO_OA_DEAL_OFFSET_LIST_REQ: 2185,
  PROTO_OA_DEAL_OFFSET_LIST_RES: 2186,
  PROTO_OA_GET_POSITION_UNREALIZED_PNL_REQ: 2187,
  PROTO_OA_GET_POSITION_UNREALIZED_PNL_RES: 2188,
  PROTO_OA_V1_PNL_CHANGE_EVENT: 2189,
  PROTO_OA_V1_PNL_CHANGE_SUBSCRIBE_REQ: 2190,
  PROTO_OA_V1_PNL_CHANGE_SUBSCRIBE_RES: 2191,
  PROTO_OA_V1_PNL_CHANGE_UN_SUBSCRIBE_REQ: 2192,
  PROTO_OA_V1_PNL_CHANGE_UN_SUBSCRIBE_RES: 2193,
  PROTO_OA_V1_SUBSCRIBE_EXECUTION_EVENTS_REQ: 2194,
  PROTO_OA_V1_SUBSCRIBE_EXECUTION_EVENTS_RES: 2195,
  PROTO_OA_TRADER_GET_GSL_SCHEDULE_REQ: 2196,
  PROTO_OA_TRADER_GET_GSL_SCHEDULE_RES: 2197,
  PROTO_OA_GSL_SCHEDULE_CHANGED_EVENT: 2198,
} as const;
export type ProtoOAPayloadType = (typeof ProtoOAPayloadType)[keyof typeof ProtoOAPayloadType];

export const ProtoOADayOfWeek = {
  NONE: 0,
  MONDAY: 1,
  TUESDAY: 2,
  WEDNESDAY: 3,
  THURSDAY: 4,
  FRIDAY: 5,
  SATURDAY: 6,
  SUNDAY: 7,
} as const;
export type ProtoOADayOfWeek = (typeof ProtoOADayOfWeek)[keyof typeof ProtoOADayOfWeek];

/** Enum for specifying type of trading commission. */
export const ProtoOACommissionType = {
  /** USD per million USD volume - usually used for FX. Example: 50 USD for 1 mil USD of trading volume. */
  USD_PER_MILLION_USD: 1,
  /** USD per 1 lot - usually used for CFDs and futures for commodities, and indices. Example: 15 USD for 1 contract. */
  USD_PER_LOT: 2,
  /** Percentage of trading volume - usually used for Equities. Example: 0.005% of notional trading volume. Multiplied by 100,000. */
  PERCENTAGE_OF_VALUE: 3,
  /** Quote ccy of Symbol per 1 lot - will be used for CFDs and futures for commodities, and indices. Example: 15 EUR for 1 contract of DAX. */
  QUOTE_CCY_PER_LOT: 4,
} as const;
export type ProtoOACommissionType = (typeof ProtoOACommissionType)[keyof typeof ProtoOACommissionType];

/** Enum for specifying stop loss and take profit distances. */
export const ProtoOASymbolDistanceType = {
  SYMBOL_DISTANCE_IN_POINTS: 1,
  SYMBOL_DISTANCE_IN_PERCENTAGE: 2,
} as const;
export type ProtoOASymbolDistanceType = (typeof ProtoOASymbolDistanceType)[keyof typeof ProtoOASymbolDistanceType];

/** Enum for specifying type of minimum trading commission. */
export const ProtoOAMinCommissionType = {
  CURRENCY: 1,
  QUOTE_CURRENCY: 2,
} as const;
export type ProtoOAMinCommissionType = (typeof ProtoOAMinCommissionType)[keyof typeof ProtoOAMinCommissionType];

/** Enum for specifying symbol trading mode. */
export const ProtoOATradingMode = {
  /** Full Access. The symbol can be freely traded. */
  ENABLED: 0,
  /** Close Only. It is impossible to open new positions for this symbol. Any previously open positions can still be closed. */
  DISABLED_WITHOUT_PENDINGS_EXECUTION: 1,
  /** Disallowed (with the execution of Pending Orders).	The symbol cannot be traded but any pending orders will still be executed. */
  DISABLED_WITH_PENDINGS_EXECUTION: 2,
  /** The symbol cannot be traded. Pending orders are automatically canceled. */
  CLOSE_ONLY_MODE: 3,
} as const;
export type ProtoOATradingMode = (typeof ProtoOATradingMode)[keyof typeof ProtoOATradingMode];

/** Enum for specifying SWAP calculation type for symbol. */
export const ProtoOASwapCalculationType = {
  /** Specifies type of SWAP computation as PIPS (0) */
  PIPS: 0,
  /** Specifies type of SWAP computation as PERCENTAGE (1, annual, in percent) */
  PERCENTAGE: 1,
  /** Specifies type of SWAP computation as POINTS (2) */
  POINTS: 2,
} as const;
export type ProtoOASwapCalculationType = (typeof ProtoOASwapCalculationType)[keyof typeof ProtoOASwapCalculationType];

/** Enum for specifying access right for a trader. */
export const ProtoOAAccessRights = {
  /** Enable all trading. */
  FULL_ACCESS: 0,
  /** Only closing trading request are enabled. */
  CLOSE_ONLY: 1,
  /** View only access. */
  NO_TRADING: 2,
  /** No access. */
  NO_LOGIN: 3,
} as const;
export type ProtoOAAccessRights = (typeof ProtoOAAccessRights)[keyof typeof ProtoOAAccessRights];

/** Enum for specifying margin calculation type for an account. */
export const ProtoOATotalMarginCalculationType = {
  MAX: 0,
  SUM: 1,
  NET: 2,
} as const;
export type ProtoOATotalMarginCalculationType = (typeof ProtoOATotalMarginCalculationType)[keyof typeof ProtoOATotalMarginCalculationType];

/** Enum for specifying type of an account. */
export const ProtoOAAccountType = {
  /** Allows multiple positions on a trading account for a symbol. */
  HEDGED: 0,
  /** Only one position per symbol is allowed on a trading account. */
  NETTED: 1,
  /** Spread betting type account. */
  SPREAD_BETTING: 2,
} as const;
export type ProtoOAAccountType = (typeof ProtoOAAccountType)[keyof typeof ProtoOAAccountType];

/** Lifetime type of accounts */
export const ProtoOAAccountLifetimeType = {
  /** Default type for live accounts and subaccounts, exempt from expiration */
  UNLIMITED: 1,
  /** Accounts that expire based on inactivity */
  LIMITED_INACTIVITY: 2,
  /** Accounts with a predefined lifespan from creation time */
  LIMITED_CREATION: 3,
  /** Accounts with a predefined lifespan from creation time but are explicitly free for proprietary firms with deposit/withdrawal restrictions (it must be available only for servers with setting.PROP_TRADING != 0 */
  LIMITED_CREATION_FREE: 4,
} as const;
export type ProtoOAAccountLifetimeType = (typeof ProtoOAAccountLifetimeType)[keyof typeof ProtoOAAccountLifetimeType];

/** Position status ENUM. */
export const ProtoOAPositionStatus = {
  POSITION_STATUS_OPEN: 1,
  POSITION_STATUS_CLOSED: 2,
  /** Empty position is created for pending order. */
  POSITION_STATUS_CREATED: 3,
  POSITION_STATUS_ERROR: 4,
} as const;
export type ProtoOAPositionStatus = (typeof ProtoOAPositionStatus)[keyof typeof ProtoOAPositionStatus];

/** Trader side ENUM. Used for order, position, deal. */
export const ProtoOATradeSide = {
  BUY: 1,
  SELL: 2,
} as const;
export type ProtoOATradeSide = (typeof ProtoOATradeSide)[keyof typeof ProtoOATradeSide];

/** Order type ENUM. */
export const ProtoOAOrderType = {
  MARKET: 1,
  LIMIT: 2,
  STOP: 3,
  STOP_LOSS_TAKE_PROFIT: 4,
  MARKET_RANGE: 5,
  STOP_LIMIT: 6,
} as const;
export type ProtoOAOrderType = (typeof ProtoOAOrderType)[keyof typeof ProtoOAOrderType];

/** Order's time in force ENUM. */
export const ProtoOATimeInForce = {
  GOOD_TILL_DATE: 1,
  GOOD_TILL_CANCEL: 2,
  IMMEDIATE_OR_CANCEL: 3,
  FILL_OR_KILL: 4,
  MARKET_ON_OPEN: 5,
} as const;
export type ProtoOATimeInForce = (typeof ProtoOATimeInForce)[keyof typeof ProtoOATimeInForce];

/** Order status ENUM. */
export const ProtoOAOrderStatus = {
  /** Order request validated and accepted for execution. */
  ORDER_STATUS_ACCEPTED: 1,
  /** Order is fully filled. */
  ORDER_STATUS_FILLED: 2,
  /** Order is rejected due to validation. */
  ORDER_STATUS_REJECTED: 3,
  /** Order expired. Might be valid for orders with partially filled volume that were expired on LP. */
  ORDER_STATUS_EXPIRED: 4,
  /** Order is cancelled. Might be valid for orders with partially filled volume that were cancelled by LP. */
  ORDER_STATUS_CANCELLED: 5,
} as const;
export type ProtoOAOrderStatus = (typeof ProtoOAOrderStatus)[keyof typeof ProtoOAOrderStatus];

/** Stop Order and Stop Lost triggering method ENUM. */
export const ProtoOAOrderTriggerMethod = {
  /** Stop Order: buy is triggered by ask, sell by bid; Stop Loss Order: for buy position is triggered by bid and for sell position by ask. */
  TRADE: 1,
  /** Stop Order: buy is triggered by bid, sell by ask; Stop Loss Order: for buy position is triggered by ask and for sell position by bid. */
  OPPOSITE: 2,
  /** The same as TRADE, but trigger is checked after the second consecutive tick. */
  DOUBLE_TRADE: 3,
  /** The same as OPPOSITE, but trigger is checked after the second consecutive tick. */
  DOUBLE_OPPOSITE: 4,
} as const;
export type ProtoOAOrderTriggerMethod = (typeof ProtoOAOrderTriggerMethod)[keyof typeof ProtoOAOrderTriggerMethod];

/** Execution event type ENUM. */
export const ProtoOAExecutionType = {
  /** Order passed validation. */
  ORDER_ACCEPTED: 2,
  /** Order filled. */
  ORDER_FILLED: 3,
  /** Pending order is changed with a new one. */
  ORDER_REPLACED: 4,
  /** Order cancelled. */
  ORDER_CANCELLED: 5,
  /** Order with GTD time in force is expired. */
  ORDER_EXPIRED: 6,
  /** Order is rejected due to validations. */
  ORDER_REJECTED: 7,
  /** Cancel order request is rejected. */
  ORDER_CANCEL_REJECTED: 8,
  /** Type related to SWAP execution events. */
  SWAP: 9,
  /** Type related to event of deposit or withdrawal cash flow operation. */
  DEPOSIT_WITHDRAW: 10,
  /** Order is partially filled. */
  ORDER_PARTIAL_FILL: 11,
  /** Type related to event of bonus deposit or bonus withdrawal. */
  BONUS_DEPOSIT_WITHDRAW: 12,
  /** Break Even added to open position (first time or promotion on fill). Sent only when subscribed by ProtoOAv1SubscribeExecutionEventsReq */
  BREAK_EVEN_SET: 13,
  /** Break Even values updated on open position. Sent only when subscribed by ProtoOAv1SubscribeExecutionEventsReq */
  BREAK_EVEN_UPDATED: 14,
  /** Break Even cleared on open position (manual clear, auto on reversal, post-trigger clear). Sent only when subscribed by ProtoOAv1SubscribeExecutionEventsReq */
  BREAK_EVEN_CLEARED: 15,
  /** BE fired → server created/replaced SLTP at BE stop (possibly clamped) */
  BREAK_EVEN_TRIGGERED: 16,
} as const;
export type ProtoOAExecutionType = (typeof ProtoOAExecutionType)[keyof typeof ProtoOAExecutionType];

/** Bonus operation type ENUM. */
export const ProtoOAChangeBonusType = {
  BONUS_DEPOSIT: 0,
  BONUS_WITHDRAW: 1,
} as const;
export type ProtoOAChangeBonusType = (typeof ProtoOAChangeBonusType)[keyof typeof ProtoOAChangeBonusType];

/** Balance operation entity. Covers all cash movement operations related to account, trading, IB operations, mirroring, etc. */
export const ProtoOAChangeBalanceType = {
  /** Cash deposit. */
  BALANCE_DEPOSIT: 0,
  /** Cash withdrawal. */
  BALANCE_WITHDRAW: 1,
  /** Received mirroring commission. */
  BALANCE_DEPOSIT_STRATEGY_COMMISSION_INNER: 3,
  /** Paid mirroring commission. */
  BALANCE_WITHDRAW_STRATEGY_COMMISSION_INNER: 4,
  /** For IB account. Commissions paid by trader. */
  BALANCE_DEPOSIT_IB_COMMISSIONS: 5,
  /** For IB account. Withdrawal of commissions shared with broker. */
  BALANCE_WITHDRAW_IB_SHARED_PERCENTAGE: 6,
  /** For IB account. Commissions paid by sub-ibs. */
  BALANCE_DEPOSIT_IB_SHARED_PERCENTAGE_FROM_SUB_IB: 7,
  /** For IB account. Commissions paid by broker. */
  BALANCE_DEPOSIT_IB_SHARED_PERCENTAGE_FROM_BROKER: 8,
  /** Deposit rebate for trading volume for period. */
  BALANCE_DEPOSIT_REBATE: 9,
  /** Withdrawal of rebate. */
  BALANCE_WITHDRAW_REBATE: 10,
  /** Mirroring commission. */
  BALANCE_DEPOSIT_STRATEGY_COMMISSION_OUTER: 11,
  /** Mirroring commission. */
  BALANCE_WITHDRAW_STRATEGY_COMMISSION_OUTER: 12,
  /** For IB account. Share commission with the Broker. */
  BALANCE_WITHDRAW_BONUS_COMPENSATION: 13,
  /** IB commissions. */
  BALANCE_WITHDRAW_IB_SHARED_PERCENTAGE_TO_BROKER: 14,
  /** Deposit dividends payments. */
  BALANCE_DEPOSIT_DIVIDENDS: 15,
  /** Negative dividend charge for short position. */
  BALANCE_WITHDRAW_DIVIDENDS: 16,
  /** Charge for guaranteedStopLoss. */
  BALANCE_WITHDRAW_GSL_CHARGE: 17,
  /** Charge of rollover fee for Shariah compliant accounts. */
  BALANCE_WITHDRAW_ROLLOVER: 18,
  /** Broker's operation to deposit bonus. */
  BALANCE_DEPOSIT_NONWITHDRAWABLE_BONUS: 19,
  /** Broker's operation to withdrawal bonus. */
  BALANCE_WITHDRAW_NONWITHDRAWABLE_BONUS: 20,
  /** Deposits of negative SWAP. */
  BALANCE_DEPOSIT_SWAP: 21,
  /** SWAP charges. */
  BALANCE_WITHDRAW_SWAP: 22,
  /** Mirroring commission. */
  BALANCE_DEPOSIT_MANAGEMENT_FEE: 27,
  /** Mirroring commission. Deprecated since 7.1 in favor of BALANCE_WITHDRAW_COPY_FEE (34). */
  BALANCE_WITHDRAW_MANAGEMENT_FEE: 28,
  /** Mirroring commission. */
  BALANCE_DEPOSIT_PERFORMANCE_FEE: 29,
  /** Withdraw for subaccount creation (cTrader Copy). */
  BALANCE_WITHDRAW_FOR_SUBACCOUNT: 30,
  /** Deposit to subaccount on creation (cTrader Copy). */
  BALANCE_DEPOSIT_TO_SUBACCOUNT: 31,
  /** Manual user's withdraw from subaccount (cTrader Copy), to parent account. */
  BALANCE_WITHDRAW_FROM_SUBACCOUNT: 32,
  /** Manual user's deposit to subaccount (cTrader Copy), from parent account. */
  BALANCE_DEPOSIT_FROM_SUBACCOUNT: 33,
  /** Withdrawal fees to Strategy Provider. */
  BALANCE_WITHDRAW_COPY_FEE: 34,
  /** Withdraw of inactivity fee from the balance. */
  BALANCE_WITHDRAW_INACTIVITY_FEE: 35,
  /** Deposit within the same server (from another account). */
  BALANCE_DEPOSIT_TRANSFER: 36,
  /** Withdraw within the same server (to another account). */
  BALANCE_WITHDRAW_TRANSFER: 37,
  /** Bonus being converted from virtual bonus to real deposit. */
  BALANCE_DEPOSIT_CONVERTED_BONUS: 38,
  /** Applies if negative balance protection is configured by broker, should make balance = 0. */
  BALANCE_DEPOSIT_NEGATIVE_BALANCE_PROTECTION: 39,
} as const;
export type ProtoOAChangeBalanceType = (typeof ProtoOAChangeBalanceType)[keyof typeof ProtoOAChangeBalanceType];

/** Deal status ENUM. */
export const ProtoOADealStatus = {
  /** Deal filled. */
  FILLED: 2,
  /** Deal is partially filled. */
  PARTIALLY_FILLED: 3,
  /** Deal is correct but was rejected by liquidity provider (e.g. no liquidity). */
  REJECTED: 4,
  /** Deal rejected by server (e.g. no price quotes). */
  INTERNALLY_REJECTED: 5,
  /** Deal is rejected by LP due to error (e.g. symbol is unknown). */
  ERROR: 6,
  /** Liquidity provider did not sent response on the deal during specified execution time period. */
  MISSED: 7,
} as const;
export type ProtoOADealStatus = (typeof ProtoOADealStatus)[keyof typeof ProtoOADealStatus];

/** Trendbar period ENUM. */
export const ProtoOATrendbarPeriod = {
  M1: 1,
  M2: 2,
  M3: 3,
  M4: 4,
  M5: 5,
  M10: 6,
  M15: 7,
  M30: 8,
  H1: 9,
  H4: 10,
  H12: 11,
  D1: 12,
  W1: 13,
  MN1: 14,
} as const;
export type ProtoOATrendbarPeriod = (typeof ProtoOATrendbarPeriod)[keyof typeof ProtoOATrendbarPeriod];

/** Price quote type. */
export const ProtoOAQuoteType = {
  BID: 1,
  ASK: 2,
} as const;
export type ProtoOAQuoteType = (typeof ProtoOAQuoteType)[keyof typeof ProtoOAQuoteType];

/** Open API application permission in regards to token ENUM. */
export const ProtoOAClientPermissionScope = {
  /** Allows to use only view commends. Trade is prohibited. */
  SCOPE_VIEW: 0,
  /** Allows to use all commands. */
  SCOPE_TRADE: 1,
} as const;
export type ProtoOAClientPermissionScope = (typeof ProtoOAClientPermissionScope)[keyof typeof ProtoOAClientPermissionScope];

/** Type of notification, currently only 3 instances of marginCall are supported. */
export const ProtoOANotificationType = {
  /** one of three margin calls, they are all similar. */
  MARGIN_LEVEL_THRESHOLD_1: 61,
  /** one of three margin calls, they are all similar. */
  MARGIN_LEVEL_THRESHOLD_2: 62,
  /** one of three margin calls, they are all similar. */
  MARGIN_LEVEL_THRESHOLD_3: 63,
} as const;
export type ProtoOANotificationType = (typeof ProtoOANotificationType)[keyof typeof ProtoOANotificationType];

/** Error code ENUM. */
export const ProtoOAErrorCode = {
  /** When token used for account authorization is expired. */
  OA_AUTH_TOKEN_EXPIRED: 1,
  /** When account is not authorized. */
  ACCOUNT_NOT_AUTHORIZED: 2,
  /** When such account no longer exists. */
  RET_NO_SUCH_LOGIN: 12,
  /** When client tries to authorize after it was already authorized. */
  ALREADY_LOGGED_IN: 14,
  /** When account is disabled. */
  RET_ACCOUNT_DISABLED: 64,
  /** Open API client is not activated or wrong client credentials. */
  CH_CLIENT_AUTH_FAILURE: 101,
  /** When a command is sent for not authorized Open API client. */
  CH_CLIENT_NOT_AUTHENTICATED: 102,
  /** Client is trying to authenticate twice. */
  CH_CLIENT_ALREADY_AUTHENTICATED: 103,
  /** Access token is invalid. */
  CH_ACCESS_TOKEN_INVALID: 104,
  /** Trading service is not available. */
  CH_SERVER_NOT_REACHABLE: 105,
  /** Trading account is not found. */
  CH_CTID_TRADER_ACCOUNT_NOT_FOUND: 106,
  /** Could not find this client id. */
  CH_OA_CLIENT_NOT_FOUND: 107,
  /** Request frequency is reached. */
  REQUEST_FREQUENCY_EXCEEDED: 108,
  /** Server is under maintenance. */
  SERVER_IS_UNDER_MAINTENANCE: 109,
  /** Operations are not allowed for this account. */
  CHANNEL_IS_BLOCKED: 110,
  /** Limit of connections is reached for this Open API client. */
  CONNECTIONS_LIMIT_EXCEEDED: 67,
  /** Not allowed to increase risk for Positions with Guaranteed Stop Loss. */
  WORSE_GSL_NOT_ALLOWED: 68,
  /** Trading disabled because symbol has holiday. */
  SYMBOL_HAS_HOLIDAY: 69,
  /** When trying to subscribe to depth, trendbars, etc. without spot subscription. */
  NOT_SUBSCRIBED_TO_SPOTS: 112,
  /** When subscription is requested for an active. */
  ALREADY_SUBSCRIBED: 113,
  /** Symbol not found. */
  SYMBOL_NOT_FOUND: 114,
  /** Note: to be merged with SYMBOL_NOT_FOUND. */
  UNKNOWN_SYMBOL: 115,
  /** When requested period (from,to) is too large or invalid values are set to from/to. */
  INCORRECT_BOUNDARIES: 35,
  /** Trading cannot be done as not quotes are available. Applicable for Book B. */
  NO_QUOTES: 117,
  /** Not enough funds to allocate margin. */
  NOT_ENOUGH_MONEY: 118,
  /** Max exposure limit is reached for a {trader, symbol, side}. */
  MAX_EXPOSURE_REACHED: 119,
  /** Position not found. */
  POSITION_NOT_FOUND: 120,
  /** Order not found. */
  ORDER_NOT_FOUND: 121,
  /** When trying to close a position that it is not open. */
  POSITION_NOT_OPEN: 122,
  /** Position in the state that does not allow to perform an operation. */
  POSITION_LOCKED: 123,
  /** Trading account reached its limit for max number of open positions and orders. */
  TOO_MANY_POSITIONS: 124,
  /** Invalid volume. */
  TRADING_BAD_VOLUME: 125,
  /** Invalid stop price. */
  TRADING_BAD_STOPS: 126,
  /** Invalid price (e.g. negative). */
  TRADING_BAD_PRICES: 127,
  /** Invalid stake volume (e.g. negative). */
  TRADING_BAD_STAKE: 128,
  /** Invalid protection prices. */
  PROTECTION_IS_TOO_CLOSE_TO_MARKET: 129,
  /** Invalid expiration. */
  TRADING_BAD_EXPIRATION_DATE: 130,
  /** Unable to apply changes as position has an order under execution. */
  PENDING_EXECUTION: 131,
  /** Trading is blocked for the symbol. */
  TRADING_DISABLED: 132,
  /** Trading account is in read only mode. */
  TRADING_NOT_ALLOWED: 133,
  /** Unable to cancel order. */
  UNABLE_TO_CANCEL_ORDER: 134,
  /** Unable to amend order. */
  UNABLE_TO_AMEND_ORDER: 135,
  /** Short selling is not allowed. */
  SHORT_SELLING_NOT_ALLOWED: 136,
  /** This session is not subscribed via ProtoOAv1PnLChangeSubscribeReq */
  NOT_SUBSCRIBED_TO_PNL: 137,
} as const;
export type ProtoOAErrorCode = (typeof ProtoOAErrorCode)[keyof typeof ProtoOAErrorCode];

export const ProtoOALimitedRiskMarginCalculationStrategy = {
  ACCORDING_TO_LEVERAGE: 0,
  ACCORDING_TO_GSL: 1,
  ACCORDING_TO_GSL_AND_LEVERAGE: 2,
} as const;
export type ProtoOALimitedRiskMarginCalculationStrategy = (typeof ProtoOALimitedRiskMarginCalculationStrategy)[keyof typeof ProtoOALimitedRiskMarginCalculationStrategy];

export const ProtoOAStopOutStrategy = {
  /** A Stop Out strategy that closes a Position with the largest Used Margin */
  MOST_MARGIN_USED_FIRST: 0,
  /** A Stop Out strategy that closes a Position with the least PnL */
  MOST_LOSING_FIRST: 1,
} as const;
export type ProtoOAStopOutStrategy = (typeof ProtoOAStopOutStrategy)[keyof typeof ProtoOAStopOutStrategy];

export const ProtoOACrudOperation = {
  PROTO_OA_CREATE: 1,
  PROTO_OA_UPDATE: 3,
  PROTO_OA_DELETE: 4,
} as const;
export type ProtoOACrudOperation = (typeof ProtoOACrudOperation)[keyof typeof ProtoOACrudOperation];

/** Base message that is used for all messages that are sent to/from Open API proxy of cTrader platform. */
export interface ProtoMessage {
  /** Serialized protobuf message that corresponds to payloadType. */
  payload?: string;
  /** Request message id, assigned by the client that will be returned in the response. */
  clientMsgId?: string;
}

/** Error response that is sent from Open API proxy when error occurs. */
export interface ProtoErrorRes {
  /** Contains name of ProtoErrorCode or other custom ErrorCodes (e.g. ProtoCHErrorCode). */
  errorCode: string;
  /** Error description. */
  description?: string;
  /** The Unix time in milliseconds of the end of the maintenance. */
  maintenanceEndTimestamp?: number;
}

/** Event that is sent from Open API proxy and can be used as criteria that connection is healthy when no other messages are sent by cTrader platform. Open API client can send this message when he needs to keep the connection open for a period without other messages longer than 30 seconds. */
export type ProtoHeartbeatEvent = Record<string, never>;

/** Request for the authorizing an application to work with the cTrader platform Proxies. */
export interface ProtoOAApplicationAuthReq {
  /** The unique Client ID provided during the registration. */
  clientId: string;
  /** The unique Client Secret provided during the registration. */
  clientSecret: string;
}

/** Response to the ProtoOAApplicationAuthReq request. */
export type ProtoOAApplicationAuthRes = Record<string, never>;

/** Request for authorizing of the trading account session. Requires established authorized connection with the client application using ProtoOAApplicationAuthReq. */
export interface ProtoOAAccountAuthReq {
  /** The unique identifier of the trader's account in cTrader platform. */
  ctidTraderAccountId: number;
  /** The Access Token issued for providing access to the Trader's Account. */
  accessToken: string;
}

/** Response to the ProtoOAApplicationAuthRes request. */
export interface ProtoOAAccountAuthRes {
  /** The unique identifier of the trader's account in cTrader platform. */
  ctidTraderAccountId: number;
}

/** Generic response when an ERROR occurred. */
export interface ProtoOAErrorRes {
  /** The unique identifier of the trader's account in cTrader platform. */
  ctidTraderAccountId?: number;
  /** The name of the ProtoErrorCode or the other custom ErrorCodes (e.g. ProtoCHErrorCode). */
  errorCode: string;
  /** The error description. */
  description?: string;
  /** The Unix time in seconds when the current maintenance session will be ended. */
  maintenanceEndTimestamp?: number;
  /** When you hit rate limit with errorCode=BLOCKED_PAYLOAD_TYPE, this field will contain amount of seconds until related payload type will be unlocked. */
  retryAfter?: number;
}

/** Event that is sent when the connection with the client application is cancelled by the server. All the sessions for the traders' accounts will be terminated. */
export interface ProtoOAClientDisconnectEvent {
  /** The disconnection reason explained. For example: The application access was blocked by cTrader Administrator. */
  reason?: string;
}

/** Event that is sent when a session to a specific trader's account is terminated by the server but the existing connections with the other trader's accounts are maintained. Reasons to trigger: account was deleted, cTID was deleted, token was refreshed, token was revoked. */
export interface ProtoOAAccountsTokenInvalidatedEvent {
  /** The unique identifier of the trader's account in cTrader platform. */
  ctidTraderAccountIds?: number[];
  /** The disconnection reason explained. For example: Access Token is expired or recalled. */
  reason?: string;
}

/** Request for getting the proxy version. Can be used to check the current version of the Open API scheme. */
export type ProtoOAVersionReq = Record<string, never>;

/** Response to the ProtoOAVersionReq request. */
export interface ProtoOAVersionRes {
  /** The current version of the server application. */
  version: string;
}

/** Request for sending a new trading order. Allowed only if the accessToken has the "trade" permissions for the trading account. */
export interface ProtoOANewOrderReq {
  /** The unique identifier of the trader's account in cTrader platform. */
  ctidTraderAccountId: number;
  /** The unique identifier of a symbol in cTrader platform. */
  symbolId: number;
  /** The type of an order - MARKET, LIMIT, STOP, MARKET_RANGE, STOP_LIMIT. */
  orderType: ProtoOAOrderType;
  /** The trade direction - BUY or SELL. */
  tradeSide: ProtoOATradeSide;
  /** The volume represented in 0.01 of a unit (e.g. 1000 in protocol means 10.00 units). */
  volume: number;
  /** The limit price, can be specified for the LIMIT order only. */
  limitPrice?: number;
  /** Stop Price, can be specified for the STOP and the STOP_LIMIT orders only. */
  stopPrice?: number;
  /** The specific order execution or expiration instruction - GOOD_TILL_DATE, GOOD_TILL_CANCEL, IMMEDIATE_OR_CANCEL, FILL_OR_KILL, MARKET_ON_OPEN. */
  timeInForce?: ProtoOATimeInForce;
  /** The Unix time in milliseconds of Order expiration. Should be set for the Good Till Date orders. */
  expirationTimestamp?: number;
  /** The absolute Stop Loss price (1.23456 for example). Not supported for the MARKER orders. */
  stopLoss?: number;
  /** The absolute Take Profit price (1.23456 for example). Unsupported for the MARKER orders. */
  takeProfit?: number;
  /** User-specified comment. MaxLength = 512. */
  comment?: string;
  /** Base price to calculate relative slippage price for MARKET_RANGE order. */
  baseSlippagePrice?: number;
  /** Slippage distance for MARKET_RANGE and STOP_LIMIT order. */
  slippageInPoints?: number;
  /** User-specified label. MaxLength = 100. */
  label?: string;
  /** Reference to the existing position if the Order is intended to modify it. */
  positionId?: number;
  /** Optional user-specific clientOrderId (similar to FIX ClOrderID). MaxLength = 50. */
  clientOrderId?: string;
  /** Relative Stop Loss that can be specified instead of the absolute as one. Specified in 1/100000 of unit of a price. (e.g. 123000 in protocol means 1.23, 53423782 means 534.23782) For BUY stopLoss = entryPrice - relativeStopLoss, for SELL stopLoss = entryPrice + relativeStopLoss. */
  relativeStopLoss?: number;
  /** Relative Take Profit that can be specified instead of the absolute one. Specified in 1/100000 of unit of a price. (e.g. 123000 in protocol means 1.23, 53423782 means 534.23782) For BUY takeProfit = entryPrice + relativeTakeProfit, for SELL takeProfit = entryPrice - relativeTakeProfit. */
  relativeTakeProfit?: number;
  /** If TRUE then stopLoss is guaranteed. Required to be set to TRUE for the Limited Risk accounts (ProtoOATrader.isLimitedRisk=true). */
  guaranteedStopLoss?: boolean;
  /** If TRUE then the Stop Loss is Trailing. */
  trailingStopLoss?: boolean;
  /** Trigger method for the STOP or the STOP_LIMIT pending order. */
  stopTriggerMethod?: ProtoOAOrderTriggerMethod;
  /** Contains data for advanced take profit. */
  advancedTakeProfit?: ProtoOAv1AdvancedTakeProfit[];
  /** Contains data for Break Even */
  breakEvenProtection?: ProtoOAv1BreakEvenProtection;
}

/** Event that is sent following the successful order acceptance or execution by the server. Acts as response to the ProtoOANewOrderReq, ProtoOACancelOrderReq, ProtoOAAmendOrderReq, ProtoOAAmendPositionSLTPReq, ProtoOAClosePositionReq requests. Also, the event is sent when a Deposit/Withdrawal took place. */
export interface ProtoOAExecutionEvent {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Type of the order operation. For example: ACCEPTED, FILLED, etc. */
  executionType: ProtoOAExecutionType;
  /** Reference to the position linked with the execution */
  position?: ProtoOAPosition;
  /** Reference to the initial order. */
  order?: ProtoOAOrder;
  /** Reference to the deal (execution). */
  deal?: ProtoOADeal;
  /** Reference to the Bonus Deposit or Withdrawal operation. */
  bonusDepositWithdraw?: ProtoOABonusDepositWithdraw;
  /** Reference to the Deposit or Withdrawal operation. */
  depositWithdraw?: ProtoOADepositWithdraw;
  /** The name of the ProtoErrorCode or the other custom ErrorCodes (e.g. ProtoCHErrorCode). */
  errorCode?: string;
  /** If TRUE then the event generated by the server logic instead of the trader's request. (e.g. stop-out). */
  isServerEvent?: boolean;
}

/** Request for cancelling existing pending order. Allowed only if the accessToken has "trade" permissions for the trading account. */
export interface ProtoOACancelOrderReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The unique ID of the order. */
  orderId: number;
}

/** Request for amending the existing pending order. Allowed only if the Access Token has "trade" permissions for the trading account. */
export interface ProtoOAAmendOrderReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The unique ID of the order. */
  orderId: number;
  /** Volume, represented in 0.01 of a unit (e.g. 1000 in protocol means 10.00 units). */
  volume?: number;
  /** The Limit Price, can be specified for the LIMIT order only. */
  limitPrice?: number;
  /** The Stop Price, can be specified for the STOP and the STOP_LIMIT orders. */
  stopPrice?: number;
  /** The Unix timestamp in milliseconds of Order expiration. Should be set for the Good Till Date orders. */
  expirationTimestamp?: number;
  /** The absolute Stop Loss price (e.g. 1.23456). Not supported for the MARKER orders. */
  stopLoss?: number;
  /** The absolute Take Profit price (e.g. 1.23456). Not supported for the MARKER orders. */
  takeProfit?: number;
  /** Slippage distance for the MARKET_RANGE and the STOP_LIMIT orders. */
  slippageInPoints?: number;
  /** The relative Stop Loss can be specified instead of the absolute one. Specified in 1/100000 of a unit of price. (e.g. 123000 in protocol means 1.23, 53423782 means 534.23782) For BUY stopLoss = entryPrice - relativeStopLoss, for SELL stopLoss = entryPrice + relativeStopLoss. */
  relativeStopLoss?: number;
  /** The relative Take Profit can be specified instead of the absolute one. Specified in 1/100000 of a unit of price. (e.g. 123000 in protocol means 1.23, 53423782 means 534.23782) For BUY takeProfit = entryPrice + relativeTakeProfit, for SELL takeProfit = entryPrice - relativeTakeProfit. */
  relativeTakeProfit?: number;
  /** If TRUE then the Stop Loss is guaranteed. Available for the French Risk or the Guaranteed Stop Loss Accounts. */
  guaranteedStopLoss?: boolean;
  /** If TRUE then the Trailing Stop Loss is applied. */
  trailingStopLoss?: boolean;
  /** Trigger method for the STOP or the STOP_LIMIT pending order. */
  stopTriggerMethod?: ProtoOAOrderTriggerMethod;
  /** Contains data for advanced take profit. */
  advancedTakeProfit?: ProtoOAv1AdvancedTakeProfit[];
  /** Contains data for Break Even */
  breakEvenProtection?: ProtoOAv1BreakEvenProtection;
}

/** Request for amending StopLoss and TakeProfit of existing position. Allowed only if the accessToken has "trade" permissions for the trading account. */
export interface ProtoOAAmendPositionSLTPReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The unique ID of the position to amend. */
  positionId: number;
  /** Absolute Stop Loss price (1.23456 for example). */
  stopLoss?: number;
  /** Absolute Take Profit price (1.26543 for example). */
  takeProfit?: number;
  /** If TRUE then the Stop Loss is guaranteed. Available for the French Risk or the Guaranteed Stop Loss Accounts. */
  guaranteedStopLoss?: boolean;
  /** If TRUE then the Trailing Stop Loss is applied. */
  trailingStopLoss?: boolean;
  /** The Stop trigger method for the Stop Loss/Take Profit order. */
  stopLossTriggerMethod?: ProtoOAOrderTriggerMethod;
  /** Contains data for advanced take profit. */
  advancedTakeProfit?: ProtoOAv1AdvancedTakeProfit[];
  /** Contains data for Break Even */
  breakEvenProtection?: ProtoOAv1BreakEvenProtection;
}

/** Request for closing or partially closing of an existing position. Allowed only if the accessToken has "trade" permissions for the trading account. */
export interface ProtoOAClosePositionReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The unique ID of the position to close. */
  positionId: number;
  /** Volume to close, represented in 0.01 of a unit (e.g. 1000 in protocol means 10.00 units). */
  volume: number;
}

/** Event that is sent when the level of the Trailing Stop Loss is changed due to the price level changes. */
export interface ProtoOATrailingSLChangedEvent {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The unique ID of the position. */
  positionId: number;
  /** The unique ID of the order. */
  orderId: number;
  /** New value of the Stop Loss price. */
  stopPrice: number;
  /** The Unix time in milliseconds when the Stop Loss was updated. */
  utcLastUpdateTimestamp: number;
}

/** Request for the list of assets available for a trader's account. */
export interface ProtoOAAssetListReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
}

/** Response to the ProtoOAAssetListReq request. */
export interface ProtoOAAssetListRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The list of assets. */
  asset?: ProtoOAAsset[];
}

/** Request for a list of symbols available for a trading account. Symbol entries are returned with the limited set of fields. */
export interface ProtoOASymbolsListReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Whether to include old archived symbols into response. */
  includeArchivedSymbols?: boolean;
}

/** Response to the ProtoOASymbolsListReq request. */
export interface ProtoOASymbolsListRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The list of symbols. */
  symbol?: ProtoOALightSymbol[];
  /** The list of archived symbols. */
  archivedSymbol?: ProtoOAArchivedSymbol[];
}

/** Request for getting a full symbol entity. */
export interface ProtoOASymbolByIdReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Unique identifier of the symbol in cTrader platform. */
  symbolId?: number[];
}

/** Response to the ProtoOASymbolByIdReq request. */
export interface ProtoOASymbolByIdRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Symbol entity with the full set of fields. */
  symbol?: ProtoOASymbol[];
  /** Archived symbols. */
  archivedSymbol?: ProtoOAArchivedSymbol[];
}

/** Request for getting a conversion chain between two assets that consists of several symbols. Use when no direct quote is available. */
export interface ProtoOASymbolsForConversionReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The ID of the firs asset in the conversation chain. e.g.: for EUR/USD the firstAssetId is EUR ID and lastAssetId is USD ID. */
  firstAssetId: number;
  /** The ID of the last asset in the conversation chain. e.g.: for EUR/USD the firstAssetId is EUR ID and lastAssetId is USD ID. */
  lastAssetId: number;
}

/** Response to the ProtoOASymbolsForConversionReq request. */
export interface ProtoOASymbolsForConversionRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Conversion chain of the symbols (e.g. EUR/USD, USD/JPY, GBP/JPY -> EUR/GBP). */
  symbol?: ProtoOALightSymbol[];
}

/** Event that is sent when the symbol is changed on the Server side. */
export interface ProtoOASymbolChangedEvent {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Unique identifier of the Symbol in cTrader platform. */
  symbolId?: number[];
}

/** Request for a list of asset classes available for the trader's account. */
export interface ProtoOAAssetClassListReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
}

/** Response to the ProtoOAAssetListReq request. */
export interface ProtoOAAssetClassListRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** List of the asset classes. */
  assetClass?: ProtoOAAssetClass[];
}

/** Request for getting data of Trader's Account. */
export interface ProtoOATraderReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
}

/** Response to the ProtoOATraderReq request. */
export interface ProtoOATraderRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The Trader account information. */
  trader: ProtoOATrader;
}

/** Event that is sent when a Trader is updated on Server side. */
export interface ProtoOATraderUpdatedEvent {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The Trader account information. */
  trader: ProtoOATrader;
}

/** Request for getting Trader's current open positions and pending orders data. */
export interface ProtoOAReconcileReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** If TRUE, then current protection orders are returned separately, otherwise you can use position.stopLoss and position.takeProfit fields. */
  returnProtectionOrders?: boolean;
}

/** The response to the ProtoOAReconcileReq request. */
export interface ProtoOAReconcileRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The list of trader's account open positions. */
  position?: ProtoOAPosition[];
  /** The list of trader's account pending orders. */
  order?: ProtoOAOrder[];
}

/** Event that is sent when errors occur during the order requests. */
export interface ProtoOAOrderErrorEvent {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The name of the ProtoErrorCode or the other custom ErrorCodes (e.g. ProtoCHErrorCode). */
  errorCode: string;
  /** The unique ID of the order. */
  orderId?: number;
  /** The unique ID of the position. */
  positionId?: number;
  /** The error description. */
  description?: string;
}

/** Request for getting Trader's deals historical data (execution details). */
export interface ProtoOADealListReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The Unix time from which the search starts >=0 (1st Jan 1970). */
  fromTimestamp?: number;
  /** The Unix time where to stop searching <= 2147483646000 (19th Jan 2038). */
  toTimestamp?: number;
  /** The maximum number of the deals to return. */
  maxRows?: number;
}

/** The response to the ProtoOADealListRes request. */
export interface ProtoOADealListRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The list of the deals. */
  deal?: ProtoOADeal[];
  /** If TRUE then the number of records by filter is larger than chunkSize, the response contains the number of records that is equal to chunkSize. */
  hasMore: boolean;
}

/** Request for getting Trader's orders filtered by timestamp */
export interface ProtoOAOrderListReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The Unix time from which the search starts >=0 (1st Jan 1970). */
  fromTimestamp?: number;
  /** The Unix time where to stop searching <= 2147483646000 (19th Jan 2038). */
  toTimestamp?: number;
}

/** The response to the ProtoOAOrderListReq request. */
export interface ProtoOAOrderListRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The list of the orders. */
  order?: ProtoOAOrder[];
  /** If TRUE then the number of records by filter is larger than chunkSize, the response contains the number of records that is equal to chunkSize. */
  hasMore: boolean;
}

/** Request for getting the margin estimate according to leverage profiles. Can be used before sending a new order request. This doesn't consider ACCORDING_TO_GSL margin calculation type, as this calculation is trivial: usedMargin = (VWAP price of the position - GSL price) * volume * Quote2Deposit. */
export interface ProtoOAExpectedMarginReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Unique identifier of the Symbol in cTrader platform. */
  symbolId: number;
  /** Volume represented in 0.01 of a unit (e.g. 1000 in protocol means 10.00 units). */
  volume?: number[];
}

/** The response to the ProtoOAExpectedMarginReq request. */
export interface ProtoOAExpectedMarginRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The buy and sell margin estimate. */
  margin?: ProtoOAExpectedMargin[];
  /** Specifies the exponent of the monetary values. E.g. moneyDigits = 8 must be interpret as business value multiplied by 10^8, then real balance would be 10053099944 / 10^8 = 100.53099944. Affects margin.buyMargin, margin.sellMargin. */
  moneyDigits?: number;
}

/** Event that is sent when the margin allocated to a specific position is changed. */
export interface ProtoOAMarginChangedEvent {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The unique ID of the position. */
  positionId: number;
  /** The new value of the margin used. */
  usedMargin: number;
  /** Specifies the exponent of the monetary values. E.g. moneyDigits = 8 must be interpret as business value multiplied by 10^8, then real balance would be 10053099944 / 10^8 = 100.53099944. Affects usedMargin. */
  moneyDigits?: number;
}

/** Request for getting Trader's historical data of deposits and withdrawals. */
export interface ProtoOACashFlowHistoryListReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The Unix time from which the search starts >=0 (1st Jan 1970). Validation: toTimestamp - fromTimestamp <= 604800000 (1 week). */
  fromTimestamp: number;
  /** The Unix time where to stop searching <= 2147483646000 (19th Jan 2038). */
  toTimestamp: number;
}

/** Response to the ProtoOACashFlowHistoryListReq request. */
export interface ProtoOACashFlowHistoryListRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The list of deposit and withdrawal operations. */
  depositWithdraw?: ProtoOADepositWithdraw[];
}

/** Request for getting the list of granted trader's account for the access token. */
export interface ProtoOAGetAccountListByAccessTokenReq {
  /** The Access Token issued for providing access to the Trader's Account. */
  accessToken: string;
}

/** Response to the ProtoOAGetAccountListByAccessTokenReq request. */
export interface ProtoOAGetAccountListByAccessTokenRes {
  /** The Access Token issued for providing access to the Trader's Account. */
  accessToken: string;
  /** SCOPE_VIEW, SCOPE_TRADE. */
  permissionScope?: ProtoOAClientPermissionScope;
  /** The list of the accounts. */
  ctidTraderAccount?: ProtoOACtidTraderAccount[];
}

/** Request to refresh the access token using refresh token of granted trader's account. */
export interface ProtoOARefreshTokenReq {
  /** The Refresh Token issued for updating Access Token. */
  refreshToken: string;
}

/** Response to the ProtoOARefreshTokenReq request. */
export interface ProtoOARefreshTokenRes {
  /** The Access Token issued for providing access to the Trader's Account. */
  accessToken: string;
  /** bearer */
  tokenType: string;
  /** Access Token expiration in seconds. */
  expiresIn: number;
  /** Your new Refresh Token. */
  refreshToken: string;
}

/** Request for subscribing on spot events of the specified symbol. After successful subscription you'll receive technical ProtoOASpotEvent with latest price, after which you'll start receiving updates on prices via consequent ProtoOASpotEvents. */
export interface ProtoOASubscribeSpotsReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Unique identifier of the Symbol in cTrader platform. */
  symbolId?: number[];
  /** If TRUE you will also receive the timestamp in ProtoOASpotEvent. */
  subscribeToSpotTimestamp?: boolean;
}

/** Response to the ProtoOASubscribeSpotsReq request. Reflects that your request to subscribe for symbol has been added to queue. You'll receive technical ProtoOASpotEvent with current price shortly after this response. */
export interface ProtoOASubscribeSpotsRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** List of symbols for which subscription was successful. */
  subscribedSymbolId?: number[];
}

/** Request for unsubscribing from the spot events of the specified symbol. Request to stop receiving ProtoOASpotEvents related to particular symbols. Unsubscription is useful to minimize traffic, especially during high volatility events. */
export interface ProtoOAUnsubscribeSpotsReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Unique identifier of the Symbol in cTrader platform. */
  symbolId?: number[];
}

/** Response to the ProtoOASubscribeSpotsRes request. Reflects that your request to unsubscribe will has been added to queue and will be completed shortly. You may still occasionally receive ProtoOASpotEvents until request processing is complete. */
export interface ProtoOAUnsubscribeSpotsRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
}

/** Event that is sent when a new spot event is generated on the server side. Requires subscription on the spot events, see ProtoOASubscribeSpotsReq. First event, received after subscription will contain latest spot prices even if market is closed. */
export interface ProtoOASpotEvent {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Unique identifier of the Symbol in cTrader platform. */
  symbolId: number;
  /** Bid price. Specified in 1/100000 of unit of a price. (e.g. 123000 in protocol means 1.23, 53423782 means 534.23782) */
  bid?: number;
  /** Ask price. Specified in 1/100000 of unit of a price. (e.g. 123000 in protocol means 1.23, 53423782 means 534.23782) */
  ask?: number;
  /** Returns live trend bar. Requires subscription on the trend bars. */
  trendbar?: ProtoOATrendbar[];
  /** Last session close. Specified in 1/100000 of unit of a price. (e.g. 123000 in protocol means 1.23, 53423782 means 534.23782) */
  sessionClose?: number;
  /** The Unix time for spot. */
  timestamp?: number;
}

/** Request for subscribing for live trend bars. Requires subscription on the spot events, see ProtoOASubscribeSpotsReq. */
export interface ProtoOASubscribeLiveTrendbarReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Specifies period of trend bar series (e.g. M1, M10, etc.). */
  period: ProtoOATrendbarPeriod;
  /** Unique identifier of the Symbol in cTrader platform. */
  symbolId: number;
}

/** Response to the ProtoOASubscribeLiveTrendbarReq request. */
export interface ProtoOASubscribeLiveTrendbarRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
}

/** Request for unsubscribing from the live trend bars. */
export interface ProtoOAUnsubscribeLiveTrendbarReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Specifies period of trend bar series (e.g. M1, M10, etc.). */
  period: ProtoOATrendbarPeriod;
  /** Unique identifier of the Symbol in cTrader platform. */
  symbolId: number;
}

/** Response to the ProtoOASubscribeLiveTrendbarReq request. */
export interface ProtoOAUnsubscribeLiveTrendbarRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
}

/** Request for getting historical trend bars for the symbol. */
export interface ProtoOAGetTrendbarsReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The Unix time in milliseconds from which the search starts. Must be bigger or equal to zero (1st Jan 1970). */
  fromTimestamp?: number;
  /** The Unix time in milliseconds of finishing the search. Smaller or equal to 2147483646000 (19th Jan 2038). */
  toTimestamp?: number;
  /** Specifies period of trend bar series (e.g. M1, M10, etc.). */
  period: ProtoOATrendbarPeriod;
  /** Unique identifier of the Symbol in cTrader platform. */
  symbolId: number;
  /** Limit number of trend bars in response back from toTimestamp. */
  count?: number;
}

/** Response to the ProtoOAGetTrendbarsReq request. */
export interface ProtoOAGetTrendbarsRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Specifies period of trend bar series (e.g. M1, M10, etc.). */
  period: ProtoOATrendbarPeriod;
  /** Simply don't use this field, as your original request already contains toTimestamp. */
  timestamp?: number;
  /** The list of trend bars. */
  trendbar?: ProtoOATrendbar[];
  /** Unique identifier of the Symbol in cTrader platform. */
  symbolId?: number;
  /** If TRUE then the number of records by filter is larger than chunkSize, the response contains the number of records that is equal to chunkSize. */
  hasMore?: boolean;
}

/** Request for getting historical tick data for the symbol. */
export interface ProtoOAGetTickDataReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Unique identifier of the Symbol in cTrader platform. */
  symbolId: number;
  /** Bid/Ask (1/2). */
  type: ProtoOAQuoteType;
  /** The Unix time in milliseconds of starting the search. Must be bigger or equal to zero (1st Jan 1970). */
  fromTimestamp?: number;
  /** The Unix time in milliseconds of finishing the search. <= 2147483646000 (19th Jan 2038). */
  toTimestamp?: number;
}

/** Response to the ProtoOAGetTickDataReq request. */
export interface ProtoOAGetTickDataRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The list of ticks is in chronological order (newest first). The first tick contains Unix time in milliseconds while all subsequent ticks have the time difference in milliseconds between the previous and the current one. */
  tickData?: ProtoOATickData[];
  /** If TRUE then the number of records by filter is larger than chunkSize, the response contains the number of records that is equal to chunkSize. */
  hasMore: boolean;
}

/** Request for getting details of Trader's profile. Limited due to GDRP requirements. */
export interface ProtoOAGetCtidProfileByTokenReq {
  /** The Access Token issued for providing access to the Trader's Account. */
  accessToken: string;
}

/** Response to the ProtoOAGetCtidProfileByTokenReq request. */
export interface ProtoOAGetCtidProfileByTokenRes {
  /** Trader's profile. */
  profile: ProtoOACtidProfile;
}

/** Event that is sent when the structure of depth of market is changed. Requires subscription on the depth of markets for the symbol, see ProtoOASubscribeDepthQuotesReq. */
export interface ProtoOADepthEvent {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Unique identifier of the Symbol in cTrader platform. */
  symbolId: number;
  /** The list of changes in the depth of market quotes. */
  newQuotes?: ProtoOADepthQuote[];
  /** The list of quotes to delete. */
  deletedQuotes?: number[];
}

/** Request for subscribing on depth of market of the specified symbol. */
export interface ProtoOASubscribeDepthQuotesReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Unique identifier of the Symbol in cTrader platform. */
  symbolId?: number[];
}

/** Response to the ProtoOASubscribeDepthQuotesReq request. */
export interface ProtoOASubscribeDepthQuotesRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
}

/** Request for unsubscribing from the depth of market of the specified symbol. */
export interface ProtoOAUnsubscribeDepthQuotesReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Unique identifier of the Symbol in cTrader platform. */
  symbolId?: number[];
}

/** Response to the ProtoOAUnsubscribeDepthQuotesReq request. */
export interface ProtoOAUnsubscribeDepthQuotesRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
}

/** Request for a list of symbol categories available for a trading account. */
export interface ProtoOASymbolCategoryListReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
}

/** Response to the ProtoSymbolCategoryListReq request. */
export interface ProtoOASymbolCategoryListRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The list of symbol categories. */
  symbolCategory?: ProtoOASymbolCategory[];
}

/** Request for logout of trading account session. */
export interface ProtoOAAccountLogoutReq {
  /** The unique identifier of the trader's account in cTrader platform. */
  ctidTraderAccountId: number;
}

/** Response to the ProtoOATraderLogoutReq request. Actual logout of trading account will be completed on ProtoOAAccountDisconnectEvent. */
export interface ProtoOAAccountLogoutRes {
  /** The unique identifier of the trader's account in cTrader platform. */
  ctidTraderAccountId: number;
}

/** Event that is sent when the established session for an account is dropped on the server side. A new session must be authorized for the account. */
export interface ProtoOAAccountDisconnectEvent {
  /** The unique identifier of the trader's account in cTrader platform. */
  ctidTraderAccountId: number;
}

/** Request for a list of existing margin call thresholds configured for a user. */
export interface ProtoOAMarginCallListReq {
  ctidTraderAccountId: number;
}

/** Response with a list of existing user Margin Calls, usually contains 3 items. */
export interface ProtoOAMarginCallListRes {
  marginCall?: ProtoOAMarginCall[];
}

/** Request to modify marginLevelThreshold of specified marginCallType for ctidTraderAccountId. */
export interface ProtoOAMarginCallUpdateReq {
  ctidTraderAccountId: number;
  marginCall: ProtoOAMarginCall;
}

/** If this response received, it means that margin call was successfully updated. */
export type ProtoOAMarginCallUpdateRes = Record<string, never>;

/** Event that is sent when a Margin Call threshold configuration is updated. */
export interface ProtoOAMarginCallUpdateEvent {
  ctidTraderAccountId: number;
  marginCall: ProtoOAMarginCall;
}

/** Event that is sent when account margin level reaches target marginLevelThreshold. Event is sent no more than once every 10 minutes to avoid spamming. */
export interface ProtoOAMarginCallTriggerEvent {
  ctidTraderAccountId: number;
  marginCall: ProtoOAMarginCall;
}

/** Request for getting a dynamic leverage entity referenced in ProtoOASymbol.leverageId. */
export interface ProtoOAGetDynamicLeverageByIDReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  leverageId: number;
}

/** Response to the ProtoOAGetDynamicLeverageByIDReq request. */
export interface ProtoOAGetDynamicLeverageByIDRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  leverage: ProtoOADynamicLeverage;
}

/** Request for retrieving the deals related to a position. */
export interface ProtoOADealListByPositionIdReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The unique ID of the position. */
  positionId: number;
  /** The Unix time in milliseconds of starting the search. Must be bigger or equal to zero (1st Jan 1970). */
  fromTimestamp?: number;
  /** The Unix time in milliseconds of finishing the search. <= 2147483646000 (19th Jan 2038). */
  toTimestamp?: number;
}

/** Response to the ProtoOADealListByPositionIdReq request. */
export interface ProtoOADealListByPositionIdRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The list of deals. */
  deal?: ProtoOADeal[];
  /** If TRUE then the number of records by filter is larger than chunkSize, the response contains the number of records that is equal to chunkSize. */
  hasMore: boolean;
}

/** Request for getting Order and its related Deals. */
export interface ProtoOAOrderDetailsReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The unique ID of the Order. */
  orderId: number;
}

/** Response to the ProtoOAOrderDetailsReq request. */
export interface ProtoOAOrderDetailsRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Order details. */
  order: ProtoOAOrder;
  /** All Deals created by filling the specified Order. */
  deal?: ProtoOADeal[];
}

/** Request for retrieving Orders related to a Position by using Position ID. Filtered by utcLastUpdateTimestamp. */
export interface ProtoOAOrderListByPositionIdReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The unique ID of the Position. */
  positionId: number;
  /** The Unix time from which the search starts >=0 (1st Jan 1970). Search by utcLastUpdateTimestamp of the Order. */
  fromTimestamp?: number;
  /** The Unix time where to stop searching <= 2147483646000 (19th Jan 2038). Search by utcLastUpdateTimestamp of the Order. */
  toTimestamp?: number;
}

/** Response to ProtoOAOrderListByPositionIdReq request. */
export interface ProtoOAOrderListByPositionIdRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Orders related to the specified Position, sorted by utcLastUpdateTimestamp in descending order (newest first). */
  order?: ProtoOAOrder[];
  /** If TRUE then the number of records by filter is larger than chunkSize, the response contains the number of records that is equal to chunkSize. */
  hasMore: boolean;
}

/** Request for getting sets of Deals that were offset by a specific Deal and that are offsetting the Deal. */
export interface ProtoOADealOffsetListReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The unique ID of the Deal. */
  dealId: number;
}

/** Response for ProtoOADealOffsetListReq. */
export interface ProtoOADealOffsetListRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** Deals which closed the specified deal. */
  offsetBy?: ProtoOADealOffset[];
  /** Deals which were closed by the specified deal. */
  offsetting?: ProtoOADealOffset[];
}

/** Request for getting trader's positions' unrealized PnLs. */
export interface ProtoOAGetPositionUnrealizedPnLReq {
  /** The unique identifier of the trader's account in cTrader platform. */
  ctidTraderAccountId: number;
}

/** Response to ProtoOAGetPositionUnrealizedPnLReq request. */
export interface ProtoOAGetPositionUnrealizedPnLRes {
  /** The unique identifier of the trader's account in cTrader platform. */
  ctidTraderAccountId: number;
  /** Information about trader's positions' unrealized PnLs. */
  positionUnrealizedPnL?: ProtoOAPositionUnrealizedPnL[];
  /** Specifies the exponent of various monetary values. E.g., moneyDigits = 8 should be interpreted as the value multiplied by 10^8 with the 'real' value equal to 10053099944 / 10^8 = 100.53099944. Affects positionUnrealizedPnL.grossUnrealizedPnL, positionUnrealizedPnL.netUnrealizedPnL. */
  moneyDigits: number;
}

/** The event that is sent when the unrealized PnL is changed due to market movement. Requires subscribing to PnL events, see ProtoOAv1PnLChangeSubscribeReq */
export interface ProtoOAv1PnLChangeEvent {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** The gross unrealized PnL denoted in the account deposit currency */
  grossUnrealizedPnL: number;
  /** The net unrealized PnL denoted in the account deposit currency */
  netUnrealizedPnL: number;
  /** Specifies the exponent of various monetary values. E.g., moneyDigits = 8 should be interpreted as the value multiplied by 10^8 with the 'real' value equal to 10053099944 / 10^8 = 100.53099944 */
  moneyDigits: number;
  /** Current margin level ratio for the account at the time of emission */
  marginLevel?: number;
}

/** The request to subscribe to ProtoOAv1PnLChangeEvent */
export interface ProtoOAv1PnLChangeSubscribeReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
}

/** The response for ProtoOAv1PnLChangeSubscribeReq */
export interface ProtoOAv1PnLChangeSubscribeRes {
  /** The unique identifier of the trader's account in cTrader platform. */
  ctidTraderAccountId: number;
}

/** The request to stop an existing subscription to PnL events. The subscriber who sends this request will stop receiving ProtoOAv1PnLChangeEvent */
export interface ProtoOAv1PnLChangeUnSubscribeReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
}

/** The response for ProtoOAv1PnLChangeUnSubscribeReq */
export interface ProtoOAv1PnLChangeUnSubscribeRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
}

/** Request to subscribe to certain execution events that are not sent by default (specifically, Break Even events). */
export interface ProtoOAv1SubscribeExecutionEventsReq {
  /** The unique identifier of the trader's account in cTrader platform. */
  ctidTraderAccountId: number;
  /** must be non-empty; applies to whole session */
  executionTypes?: ProtoOAExecutionType[];
}

/** Response to ProtoOAv1SubscribeExecutionEventsReq. */
export interface ProtoOAv1SubscribeExecutionEventsRes {
  /** The unique identifier of the trader's account in cTrader platform. */
  ctidTraderAccountId: number;
}

export interface ProtoOATraderGetGSLScheduleReq {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  scheduleId: number;
}

export interface ProtoOATraderGetGSLScheduleRes {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  schedule: ProtoOAGSLSchedule;
}

/** Event that is sent when Guaranteed Stop Loss (GSL) schedule item is changed. GSL schedule allows to change GSL settings by schedule */
export interface ProtoOAGSLScheduleChangedEvent {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts. */
  ctidTraderAccountId: number;
  /** GSL schedule entity */
  schedule: ProtoOAGSLSchedule;
  /** Create/update/delete operation */
  operation: ProtoOACrudOperation;
}

/** Asset entity. */
export interface ProtoOAAsset {
  /** The unique asset ID. */
  assetId: number;
  /** The asset name. */
  name: string;
  /** User friendly name. */
  displayName?: string;
  /** Precision of the asset. */
  digits?: number;
}

/** Trading symbol entity. */
export interface ProtoOASymbol {
  /** The unique identifier of the symbol in specific server environment within cTrader platform. Different servers have different IDs. */
  symbolId: number;
  /** Number of price digits to be displayed. */
  digits: number;
  /** Pip position on digits. */
  pipPosition: number;
  /** If TRUE then the short selling with the symbol is enabled. */
  enableShortSelling?: boolean;
  /** If TRUE then setting of guaranteedStopLoss is available for limited risk accounts. */
  guaranteedStopLoss?: boolean;
  /** Day of the week when SWAP charge amount will be tripled. Doesn't impact Rollover Commission. */
  swapRollover3Days?: ProtoOADayOfWeek;
  /** SWAP charge for long positions. */
  swapLong?: number;
  /** SWAP charge for short positions. */
  swapShort?: number;
  /** Maximum allowed volume in cents for an order with a symbol. */
  maxVolume?: number;
  /** Minimum allowed volume in cents for an order with a symbol. */
  minVolume?: number;
  /** Step of the volume in cents for an order. */
  stepVolume?: number;
  /** Value of max exposure per symbol, per account. Blocks execution if breached. */
  maxExposure?: number;
  /** Symbol trading interval, specified in seconds starting from SUNDAY 00:00 in specified time zone. */
  schedule?: ProtoOAInterval[];
  /** Commission base amount. Total commission depends on commissionType. Use preciseTradingCommissionRate. */
  commission?: number;
  /** Commission type. See ProtoOACommissionType for details. */
  commissionType?: ProtoOACommissionType;
  /** Minimum allowed distance between stop loss and current market price. */
  slDistance?: number;
  /** Minimum allowed distance between take profit and current market price. */
  tpDistance?: number;
  /** Minimum allowed distance between guaranteed stop loss and current market price. */
  gslDistance?: number;
  /** Guaranteed stop loss fee. */
  gslCharge?: number;
  /** Unit of distance measure for slDistance, tpDistance, gslDistance. */
  distanceSetIn?: ProtoOASymbolDistanceType;
  /** Minimum commission amount per trade. Use preciseMinCommission. */
  minCommission?: number;
  /** Minimum commission Type. See ProtoOAMinCommissionType for details. */
  minCommissionType?: ProtoOAMinCommissionType;
  /** Currency for minimum commission. (USD or quote currency). */
  minCommissionAsset?: string;
  /** Administrative Fee, charged instead of Swaps if the Account is marked as a "Shariah Compliant (Swap Free)". The Administrative Fee is charged daily as USD per current open volume of Position in lots. The Account charged in the Deposit currency. */
  rolloverCommission?: number;
  /** Initial period before the first rolloverCommission will be charged on the account. */
  skipRolloverDays?: number;
  /** Time zone for the symbol trading intervals. */
  scheduleTimeZone?: string;
  /** Rules for trading with the symbol. See ProtoOATradingMode for details. */
  tradingMode?: ProtoOATradingMode;
  /** Day of the week (in UTC) when Administrative Fee charge amount will be tripled. Applied only if RolloverChargePeriod = 0 or 1. */
  rolloverCommission3Days?: ProtoOADayOfWeek;
  /** Specifies type of SWAP computation as PIPS (0) or PERCENTAGE (1, annual, in percent). */
  swapCalculationType?: ProtoOASwapCalculationType;
  /** Lot size of the Symbol (in cents). */
  lotSize?: number;
  /** Commission base amount. Total commission depends on commissionType: for non-percentage types it is multiplied by 10^8, for percentage of value commission type it is multiplied by 10^5. */
  preciseTradingCommissionRate?: number;
  /** Minimum commission amount per trade multiplied by 10^8. */
  preciseMinCommission?: number;
  /** List of holidays for this symbol specified by broker. */
  holiday?: ProtoOAHoliday[];
  /** Percentage (1 = 0.01%) of the realized Gross Profit, which will be paid by the Trader for any trade if the Quote Asset of the traded Symbol is not matched with the Deposit Asset. */
  pnlConversionFeeRate?: number;
  /** The unique identifier of dynamic leverage entity. https://help.ctrader.com/ctrader/trading/dynamic-leverage */
  leverageId?: number;
  /** Period of charging swaps in hours. 24 means swaps will be charged 1 time per day, 12 - every 12 hours, 8 - every 8 hours, etc. */
  swapPeriod?: number;
  /** Time in minutes from 00:00 (UTC) when intraday swaps are charged for the first time. */
  swapTime?: number;
  /** Count of swapPeriods before the first SWAP charge. */
  skipSWAPPeriods?: number;
  /** If enabled, SWAP will be charged for all days of the week, including Saturday and Sunday. */
  chargeSwapAtWeekends?: boolean;
  /** Specifies the units in which the base Asset of the Symbol is denominated. */
  measurementUnits?: string;
  /** ID of related GSL Schedule Profile */
  gslScheduleId?: number;
}

/** Lightweight symbol entity. */
export interface ProtoOALightSymbol {
  /** The unique identifier of the symbol in specific server environment within cTrader platform. Different brokers might have different IDs. */
  symbolId: number;
  /** Name of the symbol (e.g. EUR/USD). */
  symbolName?: string;
  /** If TRUE then symbol is visible for traders. */
  enabled?: boolean;
  /** Base asset. */
  baseAssetId?: number;
  /** Quote asset. */
  quoteAssetId?: number;
  /** Id of the symbol category used for symbols grouping. */
  symbolCategoryId?: number;
  description?: string;
  /** The number used for sorting Symbols in the UI (lowest number should appear at the top). */
  sortingNumber?: number;
}

export interface ProtoOAArchivedSymbol {
  /** The unique identifier of the symbol in specific server environment within cTrader platform. Different brokers might have different IDs. */
  symbolId: number;
  /** Name of the symbol (e.g. EUR/USD). */
  name: string;
  /** The Unix time in milliseconds of the last update of the symbol. */
  utcLastUpdateTimestamp: number;
  /** Description of the symbol. */
  description?: string;
}

/** Symbol category entity. */
export interface ProtoOASymbolCategory {
  /** The unique identifier of the symbol category. */
  id: number;
  /** Link to the asset class. One asset class can have many symbol categories. */
  assetClassId: number;
  /** Category name. */
  name: string;
  /** The number used for sorting Symbol Categories in the UI (lowest number should appear at the top). */
  sortingNumber?: number;
}

/** Symbol trading session entity. */
export interface ProtoOAInterval {
  /** Interval start, specified in seconds starting from SUNDAY 00:00 in specified time zone (inclusive to the interval). */
  startSecond: number;
  /** Interval end, specified in seconds starting from SUNDAY 00:00 in specified time zone (exclusive from the interval). */
  endSecond: number;
}

/** Trading account entity. */
export interface ProtoOATrader {
  /** The unique Trader's Account ID used to match the responses to the Trader's Account. */
  ctidTraderAccountId: number;
  /** Current account balance. */
  balance: number;
  /** Balance version used to identify the final balance. Increments each time when the trader's account balance is changed. */
  balanceVersion?: number;
  /** Amount of broker's bonus allocated to the account. */
  managerBonus?: number;
  /** Amount of introducing broker bonus allocated to the account. */
  ibBonus?: number;
  /** Broker's bonus that cannot be withdrew from the account as cash. */
  nonWithdrawableBonus?: number;
  /** Access rights that an owner has to the account in cTrader platform. See ProtoOAAccessRights for details. */
  accessRights?: ProtoOAAccessRights;
  /** Deposit currency of the account. */
  depositAssetId: number;
  /** If TRUE then account is Shariah compliant. */
  swapFree?: boolean;
  /** Account leverage (e.g. If leverage = 1:50 then value = 5000). */
  leverageInCents?: number;
  /** Margin computation type for the account (MAX, SUM, NET). */
  totalMarginCalculationType?: ProtoOATotalMarginCalculationType;
  /** Maximum allowed leverage for the account. Used as validation when a Trader can change leverage value. */
  maxLeverage?: number;
  /** If TRUE then account is AMF compliant. Use isLimitedRisk and limitedRiskMarginCalculationStrategy. */
  frenchRisk?: boolean;
  /** ID of the account that is unique per server (Broker). */
  traderLogin?: number;
  /** Account type: HEDGED, NETTED, etc. */
  accountType?: ProtoOAAccountType;
  /** Some whitelabel assigned to trader by broker at the moment of account creation. */
  brokerName?: string;
  /** The Unix timestamp in milliseconds of the account registration. Should be used as minimal date in historical data requests. */
  registrationTimestamp?: number;
  /** If TRUE then account is compliant to use specific margin calculation strategy. Such accounts are require to have guaranteed stop loss on all positions. */
  isLimitedRisk?: boolean;
  /** Special strategy used in margin calculations for this account (if account isLimitedRisk). */
  limitedRiskMarginCalculationStrategy?: ProtoOALimitedRiskMarginCalculationStrategy;
  /** Specifies the exponent of the monetary values. E.g. moneyDigits = 8 must be interpret as business value multiplied by 10^8, then real balance would be 10053099944 / 10^8 = 100.53099944. Affects balance, managerBonus, ibBonus, nonWithdrawableBonus. */
  moneyDigits?: number;
  /** If TRUE - Position is fully closed on Stop Out, if FALSE - smart (partial closing) Stop Out is applied, if unspecified  - Stop Out format is determined by Broker. */
  fairStopOut?: boolean;
  /** The Stop Out strategy that is used for this Trader. The Trader can change the value in the cTrader UI if this option is not disabled by the Broker */
  stopOutStrategy?: ProtoOAStopOutStrategy;
  /** Lifetime account policy */
  accountLifetimeType?: ProtoOAAccountLifetimeType;
}

/** Contains data for advanced take profit. */
export interface ProtoOAv1AdvancedTakeProfit {
  /** Relative price from position entry price. Exactly one of takeProfit / relativeTakeProfit must be filled */
  relativeTakeProfit?: number;
  /** Absolute price for take profit protection. Exactly one of takeProfit / relativeTakeProfit must be filled */
  takeProfit?: number;
  /** Volume of an additional protection order */
  volume: number;
}

/** Trade position entity. */
export interface ProtoOAPosition {
  /** The unique ID of the position. Note: trader might have two positions with the same id if positions are taken from accounts from different brokers. */
  positionId: number;
  /** Position details. See ProtoOATradeData for details. */
  tradeData: ProtoOATradeData;
  /** Current status of the position. */
  positionStatus: ProtoOAPositionStatus;
  /** Total amount of charged swap on open position. */
  swap: number;
  /** VWAP price of the position based on all executions (orders) linked to the position. */
  price?: number;
  /** Current stop loss price. */
  stopLoss?: number;
  /** Current take profit price. */
  takeProfit?: number;
  /** The Unix time in milliseconds of the last change of the position, including amend SL/TP of the position, execution of related order, cancel or related order, etc. */
  utcLastUpdateTimestamp?: number;
  /** Current unrealized commission related to the position. */
  commission?: number;
  /** Rate for used margin computation. Represented as Base/Deposit. */
  marginRate?: number;
  /** Amount of unrealized commission related to following of strategy provider. */
  mirroringCommission?: number;
  /** If TRUE then position's stop loss is guaranteedStopLoss. */
  guaranteedStopLoss?: boolean;
  /** Amount of margin used for the position in deposit currency. */
  usedMargin?: number;
  /** Stop trigger method for SL/TP of the position. */
  stopLossTriggerMethod?: ProtoOAOrderTriggerMethod;
  /** Specifies the exponent of the monetary values. E.g. moneyDigits = 8 must be interpret as business value multiplied by 10^8, then real balance would be 10053099944 / 10^8 = 100.53099944. Affects swap, commission, mirroringCommission, usedMargin. */
  moneyDigits?: number;
  /** If TRUE then the Trailing Stop Loss is applied. */
  trailingStopLoss?: boolean;
  /** Contains data for advanced take profit. */
  advancedTakeProfit?: ProtoOAv1AdvancedTakeProfit[];
  /** Contains data for Break Even */
  breakEvenProtection?: ProtoOAv1BreakEvenProtection;
}

/** Position/order trading details entity. */
export interface ProtoOATradeData {
  /** The unique identifier of the symbol in specific server environment within cTrader platform. Different brokers might have different IDs. */
  symbolId: number;
  /** Volume in cents (e.g. 1000 in protocol means 10.00 units). */
  volume: number;
  /** Buy, Sell. */
  tradeSide: ProtoOATradeSide;
  /** The Unix time in milliseconds when position was opened or order was created. */
  openTimestamp?: number;
  /** Text label specified during order request. */
  label?: string;
  /** If TRUE then position/order stop loss is guaranteedStopLoss. */
  guaranteedStopLoss?: boolean;
  /** User-specified comment. */
  comment?: string;
  /** Specifies the units in which the Symbol is denominated. */
  measurementUnits?: string;
  /** The Unix time in milliseconds when a Position was closed */
  closeTimestamp?: number;
}

/** Trade order entity. */
export interface ProtoOAOrder {
  /** The unique ID of the order. Note: trader might have two orders with the same id if orders are taken from accounts from different brokers. */
  orderId: number;
  /** Detailed trader data. */
  tradeData: ProtoOATradeData;
  /** Order type. */
  orderType: ProtoOAOrderType;
  /** Order status. */
  orderStatus: ProtoOAOrderStatus;
  /** The Unix time in milliseconds of expiration if the order has time in force GTD. */
  expirationTimestamp?: number;
  /** Price at which an order was executed. For order with FILLED status. */
  executionPrice?: number;
  /** Part of the volume that was filled in cents (e.g. 1000 in protocol means 10.00 units). */
  executedVolume?: number;
  /** The Unix time in milliseconds of the last update of the order. */
  utcLastUpdateTimestamp?: number;
  /** Used for Market Range order with combination of slippageInPoints to specify price range were order can be executed. */
  baseSlippagePrice?: number;
  /** Used for Market Range and STOP_LIMIT orders to to specify price range were order can be executed. */
  slippageInPoints?: number;
  /** If TRUE then the order is closing part of whole position. Must have specified positionId. */
  closingOrder?: boolean;
  /** Valid only for LIMIT orders. */
  limitPrice?: number;
  /** Valid only for STOP and STOP_LIMIT orders. */
  stopPrice?: number;
  /** Absolute stopLoss price. */
  stopLoss?: number;
  /** Absolute takeProfit price. */
  takeProfit?: number;
  /** Optional ClientOrderId. Max Length = 50 chars. */
  clientOrderId?: string;
  /** Order's time in force. Depends on order type. */
  timeInForce?: ProtoOATimeInForce;
  /** ID of the position linked to the order (e.g. closing order, order that increase volume of a specific position, etc.). */
  positionId?: number;
  /** Relative stopLoss that can be specified instead of absolute as one. Specified in 1/100000 of unit of a price. (e.g. 123000 in protocol means 1.23, 53423782 means 534.23782) For BUY stopLoss = entryPrice - relativeStopLoss, for SELL stopLoss = entryPrice + relativeStopLoss. */
  relativeStopLoss?: number;
  /** Relative takeProfit that can be specified instead of absolute one. Specified in 1/100000 of unit of a price. (e.g. 123000 in protocol means 1.23, 53423782 means 534.23782) ForBUY takeProfit = entryPrice + relativeTakeProfit, for SELL takeProfit = entryPrice - relativeTakeProfit. */
  relativeTakeProfit?: number;
  /** If TRUE then order was stopped out from server side. */
  isStopOut?: boolean;
  /** If TRUE then order is trailingStopLoss. Valid for STOP_LOSS_TAKE_PROFIT order. */
  trailingStopLoss?: boolean;
  /** Trigger method for the order. Valid only for STOP and STOP_LIMIT orders. */
  stopTriggerMethod?: ProtoOAOrderTriggerMethod;
  /** Contains data for advanced take profit. */
  advancedTakeProfit?: ProtoOAv1AdvancedTakeProfit[];
  /** Contains data for Break Even */
  breakEvenProtection?: ProtoOAv1BreakEvenProtection;
}

/** Bonus deposit/withdrawal entity. */
export interface ProtoOABonusDepositWithdraw {
  /** Type of the operation. Deposit/Withdrawal. */
  operationType: ProtoOAChangeBonusType;
  /** The unique ID of the bonus deposit/withdrawal operation. */
  bonusHistoryId: number;
  /** Total amount of broker's bonus after the operation. */
  managerBonus: number;
  /** Amount of bonus deposited/withdrew by manager. */
  managerDelta: number;
  /** Total amount of introducing broker's bonus after the operation. */
  ibBonus: number;
  /** Amount of bonus deposited/withdrew by introducing broker. */
  ibDelta: number;
  /** The Unix time in milliseconds when the bonus operation was executed. */
  changeBonusTimestamp: number;
  /** Note added to operation. Visible to the trader. */
  externalNote?: string;
  /** ID of introducing broker who deposited/withdrew bonus. */
  introducingBrokerId?: number;
  /** Specifies the exponent of the monetary values. E.g. moneyDigits = 8 must be interpret as business value multiplied by 10^8, then real balance would be 10053099944 / 10^8 = 100.53099944. Affects managerBonus, managerDelta, ibBonus, ibDelta. */
  moneyDigits?: number;
}

/** Account deposit/withdrawal operation entity. */
export interface ProtoOADepositWithdraw {
  /** Type of the operation. Deposit/Withdrawal. */
  operationType: ProtoOAChangeBalanceType;
  /** The unique ID of the deposit/withdrawal operation. */
  balanceHistoryId: number;
  /** Account balance after the operation was executed. */
  balance: number;
  /** Amount of deposit/withdrawal operation. */
  delta: number;
  /** The Unix time in milliseconds when deposit/withdrawal operation was executed. */
  changeBalanceTimestamp: number;
  /** Note added to operation. Visible to the trader. */
  externalNote?: string;
  /** Balance version used to identify the final balance. Increments each time when the trader's account balance is changed. */
  balanceVersion?: number;
  /** Total account's equity after balance operation was executed. */
  equity?: number;
  /** Specifies the exponent of the monetary values. E.g. moneyDigits = 8 must be interpret as business value multiplied by 10^8, then real balance would be 10053099944 / 10^8 = 100.53099944. Affects balance, delta, equity. */
  moneyDigits?: number;
}

/** Execution entity. */
export interface ProtoOADeal {
  /** The unique ID of the execution deal. */
  dealId: number;
  /** Source order of the deal. */
  orderId: number;
  /** Source position of the deal. */
  positionId: number;
  /** Volume sent for execution, in cents. */
  volume: number;
  /** Filled volume, in cents. */
  filledVolume: number;
  /** The unique identifier of the symbol in specific server environment within cTrader platform. Different servers have different IDs. */
  symbolId: number;
  /** The Unix time in milliseconds when the deal was sent for execution. */
  createTimestamp: number;
  /** The Unix time in milliseconds when the deal was executed. */
  executionTimestamp: number;
  /** The Unix time in milliseconds when the deal was created, executed or rejected. */
  utcLastUpdateTimestamp?: number;
  /** Execution price. */
  executionPrice?: number;
  /** Buy/Sell. */
  tradeSide: ProtoOATradeSide;
  /** Status of the deal. */
  dealStatus: ProtoOADealStatus;
  /** Rate for used margin computation. Represented as Base/Deposit. */
  marginRate?: number;
  /** Amount of trading commission associated with the deal. */
  commission?: number;
  /** Base to USD conversion rate on the time of deal execution. */
  baseToUsdConversionRate?: number;
  /** Closing position detail. Valid only for closing deal. */
  closePositionDetail?: ProtoOAClosePositionDetail;
  /** Specifies the exponent of the monetary values. E.g. moneyDigits = 8 must be interpret as business value multiplied by 10^8, then real balance would be 10053099944 / 10^8 = 100.53099944. Affects commission. */
  moneyDigits?: number;
  /** Label field value from corresponding order. Used by cAlgo bots to identify its own orders. max length 100 */
  label?: string;
  /** Comment field value from corresponding order */
  comment?: string;
  /** Reason why the deal was rejected */
  rejectReason?: string;
}

/** Deal details for ProtoOADealOffsetListReq. */
export interface ProtoOADealOffset {
  /** The unique ID of the execution Deal. */
  dealId: number;
  /** Matched volume, in cents. */
  volume: number;
  /** The Unix time in milliseconds when the offset Deal was executed. */
  executionTimestamp?: number;
  /** Execution price of the offset Deal. */
  executionPrice?: number;
}

/** Trading details for closing deal. */
export interface ProtoOAClosePositionDetail {
  /** Position price at the moment of filling the closing order. */
  entryPrice: number;
  /** Amount of realized gross profit after closing deal execution. */
  grossProfit: number;
  /** Amount of realized swap related to closed volume. */
  swap: number;
  /** Amount of realized commission related to closed volume. */
  commission: number;
  /** Account balance after closing deal execution. */
  balance: number;
  /** Quote/Deposit currency conversion rate on the time of closing deal execution. */
  quoteToDepositConversionRate?: number;
  /** Closed volume in cents. */
  closedVolume?: number;
  /** Balance version of the account related to closing deal operation. */
  balanceVersion?: number;
  /** Specifies the exponent of the monetary values. E.g. moneyDigits = 8 must be interpret as business value multiplied by 10^8, then real balance would be 10053099944 / 10^8 = 100.53099944. Affects grossProfit, swap, commission, balance, pnlConversionFee. */
  moneyDigits?: number;
  /** Fee for conversion applied to the Deal in account's ccy when trader symbol's quote asset id <> ProtoOATrader.depositAssetId. */
  pnlConversionFee?: number;
}

/** Historical Trendbar entity. */
export interface ProtoOATrendbar {
  /** Bar volume in ticks. */
  volume: number;
  /** Bar period. */
  period?: ProtoOATrendbarPeriod;
  /** Low price of the bar. */
  low?: number;
  /** Delta between open and low price. open = low + deltaOpen. */
  deltaOpen?: number;
  /** Delta between close and low price. close = low + deltaClose. */
  deltaClose?: number;
  /** Delta between high and low price. high = low + deltaHigh. */
  deltaHigh?: number;
  /** The Unix time in minutes of the bar, equal to the timestamp of the open tick. */
  utcTimestampInMinutes?: number;
}

/** Expected margin computation entity. */
export interface ProtoOAExpectedMargin {
  /** Volume in cents used for computation of expected margin. */
  volume: number;
  /** Buy margin amount. */
  buyMargin: number;
  /** Sell margin amount. */
  sellMargin: number;
}

/** Historical tick data type. */
export interface ProtoOATickData {
  /** The Unix time in milliseconds of the tick. See ProtoOAGetTickDataRes.tickData for details. */
  timestamp: number;
  /** Tick price. */
  tick: number;
}

/** Trader profile entity. Empty due to GDPR. */
export interface ProtoOACtidProfile {
  userId: number;
}

/** Trader account entity. */
export interface ProtoOACtidTraderAccount {
  /** Unique identifier of the trader's account. Used to match responses to trader's accounts.cTrader platform. Different brokers might have different ids */
  ctidTraderAccountId: number;
  /** If TRUE then the account is belong to Live environment and live host must be used to authorize it */
  isLive?: boolean;
  /** TraderLogin for a specific account. Value is displayed on Client App UI */
  traderLogin?: number;
  /** The Unix time in milliseconds of the last ProtoOAClosePositionDetail happened to this account. */
  lastClosingDealTimestamp?: number;
  /** The Unix time in milliseconds of the last ProtoOADepositWithdraw happened to this account. */
  lastBalanceUpdateTimestamp?: number;
  /** The name of the broker to which the account belongs to. Shortened to be displayed in the UI. */
  brokerTitleShort?: string;
}

/** Asset class entity. */
export interface ProtoOAAssetClass {
  /** Unique asset ID. */
  id?: number;
  /** Asset class name. */
  name?: string;
  /** The number used for sorting Asset Classes in the UI (lowest number should appear at the top). */
  sortingNumber?: number;
}

/** Depth of market entity. */
export interface ProtoOADepthQuote {
  /** Quote ID. */
  id: number;
  /** Quote size in cents. */
  size: number;
  /** Bid price for bid quotes. */
  bid?: number;
  /** Ask price for ask quotes. */
  ask?: number;
}

/** Margin call entity, specifies threshold for exact margin call type. Only 3 instances of margin calls are supported, identified by marginCallType. See ProtoOANotificationType for details. */
export interface ProtoOAMarginCall {
  /** Type of margin call. All margin calls are similar, only difference is in marginLevelThreshold. */
  marginCallType: ProtoOANotificationType;
  /** Margin level threshold for margin call. */
  marginLevelThreshold: number;
  /** The Unix time in milliseconds of the last update of the margin call. */
  utcLastUpdateTimestamp?: number;
}

export interface ProtoOAHoliday {
  /** Unique ID of holiday. */
  holidayId: number;
  /** Name of holiday. */
  name: string;
  /** Description of holiday. */
  description?: string;
  /** Timezone used for holiday. */
  scheduleTimeZone: string;
  /** Amount of days from 1st Jan 1970, multiply it by 86400000 to get Unix time in milliseconds. */
  holidayDate: number;
  /** If TRUE, then the holiday happens each year. */
  isRecurring: boolean;
  /** Amount of seconds from 00:00:00 of the holiday day when holiday actually starts. */
  startSecond?: number;
  /** Amount of seconds from 00:00:00 of the holiday day when holiday actually finishes. */
  endSecond?: number;
}

export interface ProtoOADynamicLeverage {
  /** Unique ID of dynamic leverage. */
  leverageId: number;
  /** Tiers sorted by volume. Last tier's leverage is applied also to volume above specified. */
  tiers?: ProtoOADynamicLeverageTier[];
}

export interface ProtoOADynamicLeverageTier {
  /** Max USD volume (in cents) of the Open Position (per side) to apply specified leverage. Last tier's leverage is applied also to volume above specified. */
  volume: number;
  /** Applied leverage. */
  leverage: number;
}

/** GSL Schedule entity */
export interface ProtoOAGSLSchedule {
  /** ID of GSL Schedule */
  scheduleId: number;
  /** Name of this GSL Schedule */
  name: string;
  /** List of (time -> multiplier) Schedule Tiers */
  tiers?: ProtoOAGSLScheduleTier[];
}

/** GSL Tier entity */
export interface ProtoOAGSLScheduleTier {
  /** This Tier is active from startTime (Count of seconds from 00:00:00) */
  startTime: number;
  /** Tier's multiplier (in percents): 34 means 34% */
  multiplier: number;
}

export interface ProtoOAPositionUnrealizedPnL {
  /** The position ID. */
  positionId: number;
  /** The gross unrealized PnL of the position denoted in the account deposit currency. */
  grossUnrealizedPnL: number;
  /** The net unrealized PnL of the position denoted in the account deposit currency. It does not include potential closing commission. */
  netUnrealizedPnL: number;
}

/** Break Even protection. */
export interface ProtoOAv1BreakEvenProtection {
  /** Indicates number of pips from entry price to trigger Break Even protections */
  triggerPricePips: number;
  /** When Break Even protections are triggered they are set at break even level + additionalDistancePips */
  additionalDistancePips: number;
}

/** Payload type number of every message that can be sent or received. */
export const PAYLOAD_TYPE = {
  ProtoErrorRes: 50,
  ProtoHeartbeatEvent: 51,
  ProtoOAApplicationAuthReq: 2100,
  ProtoOAApplicationAuthRes: 2101,
  ProtoOAAccountAuthReq: 2102,
  ProtoOAAccountAuthRes: 2103,
  ProtoOAErrorRes: 2142,
  ProtoOAClientDisconnectEvent: 2148,
  ProtoOAAccountsTokenInvalidatedEvent: 2147,
  ProtoOAVersionReq: 2104,
  ProtoOAVersionRes: 2105,
  ProtoOANewOrderReq: 2106,
  ProtoOAExecutionEvent: 2126,
  ProtoOACancelOrderReq: 2108,
  ProtoOAAmendOrderReq: 2109,
  ProtoOAAmendPositionSLTPReq: 2110,
  ProtoOAClosePositionReq: 2111,
  ProtoOATrailingSLChangedEvent: 2107,
  ProtoOAAssetListReq: 2112,
  ProtoOAAssetListRes: 2113,
  ProtoOASymbolsListReq: 2114,
  ProtoOASymbolsListRes: 2115,
  ProtoOASymbolByIdReq: 2116,
  ProtoOASymbolByIdRes: 2117,
  ProtoOASymbolsForConversionReq: 2118,
  ProtoOASymbolsForConversionRes: 2119,
  ProtoOASymbolChangedEvent: 2120,
  ProtoOAAssetClassListReq: 2153,
  ProtoOAAssetClassListRes: 2154,
  ProtoOATraderReq: 2121,
  ProtoOATraderRes: 2122,
  ProtoOATraderUpdatedEvent: 2123,
  ProtoOAReconcileReq: 2124,
  ProtoOAReconcileRes: 2125,
  ProtoOAOrderErrorEvent: 2132,
  ProtoOADealListReq: 2133,
  ProtoOADealListRes: 2134,
  ProtoOAOrderListReq: 2175,
  ProtoOAOrderListRes: 2176,
  ProtoOAExpectedMarginReq: 2139,
  ProtoOAExpectedMarginRes: 2140,
  ProtoOAMarginChangedEvent: 2141,
  ProtoOACashFlowHistoryListReq: 2143,
  ProtoOACashFlowHistoryListRes: 2144,
  ProtoOAGetAccountListByAccessTokenReq: 2149,
  ProtoOAGetAccountListByAccessTokenRes: 2150,
  ProtoOARefreshTokenReq: 2173,
  ProtoOARefreshTokenRes: 2174,
  ProtoOASubscribeSpotsReq: 2127,
  ProtoOASubscribeSpotsRes: 2128,
  ProtoOAUnsubscribeSpotsReq: 2129,
  ProtoOAUnsubscribeSpotsRes: 2130,
  ProtoOASpotEvent: 2131,
  ProtoOASubscribeLiveTrendbarReq: 2135,
  ProtoOASubscribeLiveTrendbarRes: 2165,
  ProtoOAUnsubscribeLiveTrendbarReq: 2136,
  ProtoOAUnsubscribeLiveTrendbarRes: 2166,
  ProtoOAGetTrendbarsReq: 2137,
  ProtoOAGetTrendbarsRes: 2138,
  ProtoOAGetTickDataReq: 2145,
  ProtoOAGetTickDataRes: 2146,
  ProtoOAGetCtidProfileByTokenReq: 2151,
  ProtoOAGetCtidProfileByTokenRes: 2152,
  ProtoOADepthEvent: 2155,
  ProtoOASubscribeDepthQuotesReq: 2156,
  ProtoOASubscribeDepthQuotesRes: 2157,
  ProtoOAUnsubscribeDepthQuotesReq: 2158,
  ProtoOAUnsubscribeDepthQuotesRes: 2159,
  ProtoOASymbolCategoryListReq: 2160,
  ProtoOASymbolCategoryListRes: 2161,
  ProtoOAAccountLogoutReq: 2162,
  ProtoOAAccountLogoutRes: 2163,
  ProtoOAAccountDisconnectEvent: 2164,
  ProtoOAMarginCallListReq: 2167,
  ProtoOAMarginCallListRes: 2168,
  ProtoOAMarginCallUpdateReq: 2169,
  ProtoOAMarginCallUpdateRes: 2170,
  ProtoOAMarginCallUpdateEvent: 2171,
  ProtoOAMarginCallTriggerEvent: 2172,
  ProtoOAGetDynamicLeverageByIDReq: 2177,
  ProtoOAGetDynamicLeverageByIDRes: 2178,
  ProtoOADealListByPositionIdReq: 2179,
  ProtoOADealListByPositionIdRes: 2180,
  ProtoOAOrderDetailsReq: 2181,
  ProtoOAOrderDetailsRes: 2182,
  ProtoOAOrderListByPositionIdReq: 2183,
  ProtoOAOrderListByPositionIdRes: 2184,
  ProtoOADealOffsetListReq: 2185,
  ProtoOADealOffsetListRes: 2186,
  ProtoOAGetPositionUnrealizedPnLReq: 2187,
  ProtoOAGetPositionUnrealizedPnLRes: 2188,
  ProtoOAv1PnLChangeEvent: 2189,
  ProtoOAv1PnLChangeSubscribeReq: 2190,
  ProtoOAv1PnLChangeSubscribeRes: 2191,
  ProtoOAv1PnLChangeUnSubscribeReq: 2192,
  ProtoOAv1PnLChangeUnSubscribeRes: 2193,
  ProtoOAv1SubscribeExecutionEventsReq: 2194,
  ProtoOAv1SubscribeExecutionEventsRes: 2195,
  ProtoOATraderGetGSLScheduleReq: 2196,
  ProtoOATraderGetGSLScheduleRes: 2197,
  ProtoOAGSLScheduleChangedEvent: 2198,
} as const;

/** Message name for a payload type number. */
export const MESSAGE_NAME: Readonly<Record<number, MessageName>> = {
  50: 'ProtoErrorRes',
  51: 'ProtoHeartbeatEvent',
  2100: 'ProtoOAApplicationAuthReq',
  2101: 'ProtoOAApplicationAuthRes',
  2102: 'ProtoOAAccountAuthReq',
  2103: 'ProtoOAAccountAuthRes',
  2142: 'ProtoOAErrorRes',
  2148: 'ProtoOAClientDisconnectEvent',
  2147: 'ProtoOAAccountsTokenInvalidatedEvent',
  2104: 'ProtoOAVersionReq',
  2105: 'ProtoOAVersionRes',
  2106: 'ProtoOANewOrderReq',
  2126: 'ProtoOAExecutionEvent',
  2108: 'ProtoOACancelOrderReq',
  2109: 'ProtoOAAmendOrderReq',
  2110: 'ProtoOAAmendPositionSLTPReq',
  2111: 'ProtoOAClosePositionReq',
  2107: 'ProtoOATrailingSLChangedEvent',
  2112: 'ProtoOAAssetListReq',
  2113: 'ProtoOAAssetListRes',
  2114: 'ProtoOASymbolsListReq',
  2115: 'ProtoOASymbolsListRes',
  2116: 'ProtoOASymbolByIdReq',
  2117: 'ProtoOASymbolByIdRes',
  2118: 'ProtoOASymbolsForConversionReq',
  2119: 'ProtoOASymbolsForConversionRes',
  2120: 'ProtoOASymbolChangedEvent',
  2153: 'ProtoOAAssetClassListReq',
  2154: 'ProtoOAAssetClassListRes',
  2121: 'ProtoOATraderReq',
  2122: 'ProtoOATraderRes',
  2123: 'ProtoOATraderUpdatedEvent',
  2124: 'ProtoOAReconcileReq',
  2125: 'ProtoOAReconcileRes',
  2132: 'ProtoOAOrderErrorEvent',
  2133: 'ProtoOADealListReq',
  2134: 'ProtoOADealListRes',
  2175: 'ProtoOAOrderListReq',
  2176: 'ProtoOAOrderListRes',
  2139: 'ProtoOAExpectedMarginReq',
  2140: 'ProtoOAExpectedMarginRes',
  2141: 'ProtoOAMarginChangedEvent',
  2143: 'ProtoOACashFlowHistoryListReq',
  2144: 'ProtoOACashFlowHistoryListRes',
  2149: 'ProtoOAGetAccountListByAccessTokenReq',
  2150: 'ProtoOAGetAccountListByAccessTokenRes',
  2173: 'ProtoOARefreshTokenReq',
  2174: 'ProtoOARefreshTokenRes',
  2127: 'ProtoOASubscribeSpotsReq',
  2128: 'ProtoOASubscribeSpotsRes',
  2129: 'ProtoOAUnsubscribeSpotsReq',
  2130: 'ProtoOAUnsubscribeSpotsRes',
  2131: 'ProtoOASpotEvent',
  2135: 'ProtoOASubscribeLiveTrendbarReq',
  2165: 'ProtoOASubscribeLiveTrendbarRes',
  2136: 'ProtoOAUnsubscribeLiveTrendbarReq',
  2166: 'ProtoOAUnsubscribeLiveTrendbarRes',
  2137: 'ProtoOAGetTrendbarsReq',
  2138: 'ProtoOAGetTrendbarsRes',
  2145: 'ProtoOAGetTickDataReq',
  2146: 'ProtoOAGetTickDataRes',
  2151: 'ProtoOAGetCtidProfileByTokenReq',
  2152: 'ProtoOAGetCtidProfileByTokenRes',
  2155: 'ProtoOADepthEvent',
  2156: 'ProtoOASubscribeDepthQuotesReq',
  2157: 'ProtoOASubscribeDepthQuotesRes',
  2158: 'ProtoOAUnsubscribeDepthQuotesReq',
  2159: 'ProtoOAUnsubscribeDepthQuotesRes',
  2160: 'ProtoOASymbolCategoryListReq',
  2161: 'ProtoOASymbolCategoryListRes',
  2162: 'ProtoOAAccountLogoutReq',
  2163: 'ProtoOAAccountLogoutRes',
  2164: 'ProtoOAAccountDisconnectEvent',
  2167: 'ProtoOAMarginCallListReq',
  2168: 'ProtoOAMarginCallListRes',
  2169: 'ProtoOAMarginCallUpdateReq',
  2170: 'ProtoOAMarginCallUpdateRes',
  2171: 'ProtoOAMarginCallUpdateEvent',
  2172: 'ProtoOAMarginCallTriggerEvent',
  2177: 'ProtoOAGetDynamicLeverageByIDReq',
  2178: 'ProtoOAGetDynamicLeverageByIDRes',
  2179: 'ProtoOADealListByPositionIdReq',
  2180: 'ProtoOADealListByPositionIdRes',
  2181: 'ProtoOAOrderDetailsReq',
  2182: 'ProtoOAOrderDetailsRes',
  2183: 'ProtoOAOrderListByPositionIdReq',
  2184: 'ProtoOAOrderListByPositionIdRes',
  2185: 'ProtoOADealOffsetListReq',
  2186: 'ProtoOADealOffsetListRes',
  2187: 'ProtoOAGetPositionUnrealizedPnLReq',
  2188: 'ProtoOAGetPositionUnrealizedPnLRes',
  2189: 'ProtoOAv1PnLChangeEvent',
  2190: 'ProtoOAv1PnLChangeSubscribeReq',
  2191: 'ProtoOAv1PnLChangeSubscribeRes',
  2192: 'ProtoOAv1PnLChangeUnSubscribeReq',
  2193: 'ProtoOAv1PnLChangeUnSubscribeRes',
  2194: 'ProtoOAv1SubscribeExecutionEventsReq',
  2195: 'ProtoOAv1SubscribeExecutionEventsRes',
  2196: 'ProtoOATraderGetGSLScheduleReq',
  2197: 'ProtoOATraderGetGSLScheduleRes',
  2198: 'ProtoOAGSLScheduleChangedEvent',
};

/** Every message that has a payload type, by name. */
export interface MessageMap {
  ProtoErrorRes: ProtoErrorRes;
  ProtoHeartbeatEvent: ProtoHeartbeatEvent;
  ProtoOAApplicationAuthReq: ProtoOAApplicationAuthReq;
  ProtoOAApplicationAuthRes: ProtoOAApplicationAuthRes;
  ProtoOAAccountAuthReq: ProtoOAAccountAuthReq;
  ProtoOAAccountAuthRes: ProtoOAAccountAuthRes;
  ProtoOAErrorRes: ProtoOAErrorRes;
  ProtoOAClientDisconnectEvent: ProtoOAClientDisconnectEvent;
  ProtoOAAccountsTokenInvalidatedEvent: ProtoOAAccountsTokenInvalidatedEvent;
  ProtoOAVersionReq: ProtoOAVersionReq;
  ProtoOAVersionRes: ProtoOAVersionRes;
  ProtoOANewOrderReq: ProtoOANewOrderReq;
  ProtoOAExecutionEvent: ProtoOAExecutionEvent;
  ProtoOACancelOrderReq: ProtoOACancelOrderReq;
  ProtoOAAmendOrderReq: ProtoOAAmendOrderReq;
  ProtoOAAmendPositionSLTPReq: ProtoOAAmendPositionSLTPReq;
  ProtoOAClosePositionReq: ProtoOAClosePositionReq;
  ProtoOATrailingSLChangedEvent: ProtoOATrailingSLChangedEvent;
  ProtoOAAssetListReq: ProtoOAAssetListReq;
  ProtoOAAssetListRes: ProtoOAAssetListRes;
  ProtoOASymbolsListReq: ProtoOASymbolsListReq;
  ProtoOASymbolsListRes: ProtoOASymbolsListRes;
  ProtoOASymbolByIdReq: ProtoOASymbolByIdReq;
  ProtoOASymbolByIdRes: ProtoOASymbolByIdRes;
  ProtoOASymbolsForConversionReq: ProtoOASymbolsForConversionReq;
  ProtoOASymbolsForConversionRes: ProtoOASymbolsForConversionRes;
  ProtoOASymbolChangedEvent: ProtoOASymbolChangedEvent;
  ProtoOAAssetClassListReq: ProtoOAAssetClassListReq;
  ProtoOAAssetClassListRes: ProtoOAAssetClassListRes;
  ProtoOATraderReq: ProtoOATraderReq;
  ProtoOATraderRes: ProtoOATraderRes;
  ProtoOATraderUpdatedEvent: ProtoOATraderUpdatedEvent;
  ProtoOAReconcileReq: ProtoOAReconcileReq;
  ProtoOAReconcileRes: ProtoOAReconcileRes;
  ProtoOAOrderErrorEvent: ProtoOAOrderErrorEvent;
  ProtoOADealListReq: ProtoOADealListReq;
  ProtoOADealListRes: ProtoOADealListRes;
  ProtoOAOrderListReq: ProtoOAOrderListReq;
  ProtoOAOrderListRes: ProtoOAOrderListRes;
  ProtoOAExpectedMarginReq: ProtoOAExpectedMarginReq;
  ProtoOAExpectedMarginRes: ProtoOAExpectedMarginRes;
  ProtoOAMarginChangedEvent: ProtoOAMarginChangedEvent;
  ProtoOACashFlowHistoryListReq: ProtoOACashFlowHistoryListReq;
  ProtoOACashFlowHistoryListRes: ProtoOACashFlowHistoryListRes;
  ProtoOAGetAccountListByAccessTokenReq: ProtoOAGetAccountListByAccessTokenReq;
  ProtoOAGetAccountListByAccessTokenRes: ProtoOAGetAccountListByAccessTokenRes;
  ProtoOARefreshTokenReq: ProtoOARefreshTokenReq;
  ProtoOARefreshTokenRes: ProtoOARefreshTokenRes;
  ProtoOASubscribeSpotsReq: ProtoOASubscribeSpotsReq;
  ProtoOASubscribeSpotsRes: ProtoOASubscribeSpotsRes;
  ProtoOAUnsubscribeSpotsReq: ProtoOAUnsubscribeSpotsReq;
  ProtoOAUnsubscribeSpotsRes: ProtoOAUnsubscribeSpotsRes;
  ProtoOASpotEvent: ProtoOASpotEvent;
  ProtoOASubscribeLiveTrendbarReq: ProtoOASubscribeLiveTrendbarReq;
  ProtoOASubscribeLiveTrendbarRes: ProtoOASubscribeLiveTrendbarRes;
  ProtoOAUnsubscribeLiveTrendbarReq: ProtoOAUnsubscribeLiveTrendbarReq;
  ProtoOAUnsubscribeLiveTrendbarRes: ProtoOAUnsubscribeLiveTrendbarRes;
  ProtoOAGetTrendbarsReq: ProtoOAGetTrendbarsReq;
  ProtoOAGetTrendbarsRes: ProtoOAGetTrendbarsRes;
  ProtoOAGetTickDataReq: ProtoOAGetTickDataReq;
  ProtoOAGetTickDataRes: ProtoOAGetTickDataRes;
  ProtoOAGetCtidProfileByTokenReq: ProtoOAGetCtidProfileByTokenReq;
  ProtoOAGetCtidProfileByTokenRes: ProtoOAGetCtidProfileByTokenRes;
  ProtoOADepthEvent: ProtoOADepthEvent;
  ProtoOASubscribeDepthQuotesReq: ProtoOASubscribeDepthQuotesReq;
  ProtoOASubscribeDepthQuotesRes: ProtoOASubscribeDepthQuotesRes;
  ProtoOAUnsubscribeDepthQuotesReq: ProtoOAUnsubscribeDepthQuotesReq;
  ProtoOAUnsubscribeDepthQuotesRes: ProtoOAUnsubscribeDepthQuotesRes;
  ProtoOASymbolCategoryListReq: ProtoOASymbolCategoryListReq;
  ProtoOASymbolCategoryListRes: ProtoOASymbolCategoryListRes;
  ProtoOAAccountLogoutReq: ProtoOAAccountLogoutReq;
  ProtoOAAccountLogoutRes: ProtoOAAccountLogoutRes;
  ProtoOAAccountDisconnectEvent: ProtoOAAccountDisconnectEvent;
  ProtoOAMarginCallListReq: ProtoOAMarginCallListReq;
  ProtoOAMarginCallListRes: ProtoOAMarginCallListRes;
  ProtoOAMarginCallUpdateReq: ProtoOAMarginCallUpdateReq;
  ProtoOAMarginCallUpdateRes: ProtoOAMarginCallUpdateRes;
  ProtoOAMarginCallUpdateEvent: ProtoOAMarginCallUpdateEvent;
  ProtoOAMarginCallTriggerEvent: ProtoOAMarginCallTriggerEvent;
  ProtoOAGetDynamicLeverageByIDReq: ProtoOAGetDynamicLeverageByIDReq;
  ProtoOAGetDynamicLeverageByIDRes: ProtoOAGetDynamicLeverageByIDRes;
  ProtoOADealListByPositionIdReq: ProtoOADealListByPositionIdReq;
  ProtoOADealListByPositionIdRes: ProtoOADealListByPositionIdRes;
  ProtoOAOrderDetailsReq: ProtoOAOrderDetailsReq;
  ProtoOAOrderDetailsRes: ProtoOAOrderDetailsRes;
  ProtoOAOrderListByPositionIdReq: ProtoOAOrderListByPositionIdReq;
  ProtoOAOrderListByPositionIdRes: ProtoOAOrderListByPositionIdRes;
  ProtoOADealOffsetListReq: ProtoOADealOffsetListReq;
  ProtoOADealOffsetListRes: ProtoOADealOffsetListRes;
  ProtoOAGetPositionUnrealizedPnLReq: ProtoOAGetPositionUnrealizedPnLReq;
  ProtoOAGetPositionUnrealizedPnLRes: ProtoOAGetPositionUnrealizedPnLRes;
  ProtoOAv1PnLChangeEvent: ProtoOAv1PnLChangeEvent;
  ProtoOAv1PnLChangeSubscribeReq: ProtoOAv1PnLChangeSubscribeReq;
  ProtoOAv1PnLChangeSubscribeRes: ProtoOAv1PnLChangeSubscribeRes;
  ProtoOAv1PnLChangeUnSubscribeReq: ProtoOAv1PnLChangeUnSubscribeReq;
  ProtoOAv1PnLChangeUnSubscribeRes: ProtoOAv1PnLChangeUnSubscribeRes;
  ProtoOAv1SubscribeExecutionEventsReq: ProtoOAv1SubscribeExecutionEventsReq;
  ProtoOAv1SubscribeExecutionEventsRes: ProtoOAv1SubscribeExecutionEventsRes;
  ProtoOATraderGetGSLScheduleReq: ProtoOATraderGetGSLScheduleReq;
  ProtoOATraderGetGSLScheduleRes: ProtoOATraderGetGSLScheduleRes;
  ProtoOAGSLScheduleChangedEvent: ProtoOAGSLScheduleChangedEvent;
}
export type MessageName = keyof MessageMap;

/** The message the server answers each request with. */
export interface ResponseMap {
  ProtoOAApplicationAuthReq: ProtoOAApplicationAuthRes;
  ProtoOAAccountAuthReq: ProtoOAAccountAuthRes;
  ProtoOAVersionReq: ProtoOAVersionRes;
  ProtoOANewOrderReq: ProtoOAExecutionEvent;
  ProtoOACancelOrderReq: ProtoOAExecutionEvent;
  ProtoOAAmendOrderReq: ProtoOAExecutionEvent;
  ProtoOAAmendPositionSLTPReq: ProtoOAExecutionEvent;
  ProtoOAClosePositionReq: ProtoOAExecutionEvent;
  ProtoOAAssetListReq: ProtoOAAssetListRes;
  ProtoOASymbolsListReq: ProtoOASymbolsListRes;
  ProtoOASymbolByIdReq: ProtoOASymbolByIdRes;
  ProtoOASymbolsForConversionReq: ProtoOASymbolsForConversionRes;
  ProtoOAAssetClassListReq: ProtoOAAssetClassListRes;
  ProtoOATraderReq: ProtoOATraderRes;
  ProtoOAReconcileReq: ProtoOAReconcileRes;
  ProtoOADealListReq: ProtoOADealListRes;
  ProtoOAOrderListReq: ProtoOAOrderListRes;
  ProtoOAExpectedMarginReq: ProtoOAExpectedMarginRes;
  ProtoOACashFlowHistoryListReq: ProtoOACashFlowHistoryListRes;
  ProtoOAGetAccountListByAccessTokenReq: ProtoOAGetAccountListByAccessTokenRes;
  ProtoOARefreshTokenReq: ProtoOARefreshTokenRes;
  ProtoOASubscribeSpotsReq: ProtoOASubscribeSpotsRes;
  ProtoOAUnsubscribeSpotsReq: ProtoOAUnsubscribeSpotsRes;
  ProtoOASubscribeLiveTrendbarReq: ProtoOASubscribeLiveTrendbarRes;
  ProtoOAUnsubscribeLiveTrendbarReq: ProtoOAUnsubscribeLiveTrendbarRes;
  ProtoOAGetTrendbarsReq: ProtoOAGetTrendbarsRes;
  ProtoOAGetTickDataReq: ProtoOAGetTickDataRes;
  ProtoOAGetCtidProfileByTokenReq: ProtoOAGetCtidProfileByTokenRes;
  ProtoOASubscribeDepthQuotesReq: ProtoOASubscribeDepthQuotesRes;
  ProtoOAUnsubscribeDepthQuotesReq: ProtoOAUnsubscribeDepthQuotesRes;
  ProtoOASymbolCategoryListReq: ProtoOASymbolCategoryListRes;
  ProtoOAAccountLogoutReq: ProtoOAAccountLogoutRes;
  ProtoOAMarginCallListReq: ProtoOAMarginCallListRes;
  ProtoOAMarginCallUpdateReq: ProtoOAMarginCallUpdateRes;
  ProtoOAGetDynamicLeverageByIDReq: ProtoOAGetDynamicLeverageByIDRes;
  ProtoOADealListByPositionIdReq: ProtoOADealListByPositionIdRes;
  ProtoOAOrderDetailsReq: ProtoOAOrderDetailsRes;
  ProtoOAOrderListByPositionIdReq: ProtoOAOrderListByPositionIdRes;
  ProtoOADealOffsetListReq: ProtoOADealOffsetListRes;
  ProtoOAGetPositionUnrealizedPnLReq: ProtoOAGetPositionUnrealizedPnLRes;
  ProtoOAv1PnLChangeSubscribeReq: ProtoOAv1PnLChangeSubscribeRes;
  ProtoOAv1PnLChangeUnSubscribeReq: ProtoOAv1PnLChangeUnSubscribeRes;
  ProtoOAv1SubscribeExecutionEventsReq: ProtoOAv1SubscribeExecutionEventsRes;
  ProtoOATraderGetGSLScheduleReq: ProtoOATraderGetGSLScheduleRes;
}
export type RequestName = keyof ResponseMap;

/** Enum objects by name, for normalising JSON payloads. */
export const ENUMS: Readonly<Record<string, Readonly<Record<string, number>>>> = {
  ProtoPayloadType,
  ProtoErrorCode,
  ProtoOAPayloadType,
  ProtoOADayOfWeek,
  ProtoOACommissionType,
  ProtoOASymbolDistanceType,
  ProtoOAMinCommissionType,
  ProtoOATradingMode,
  ProtoOASwapCalculationType,
  ProtoOAAccessRights,
  ProtoOATotalMarginCalculationType,
  ProtoOAAccountType,
  ProtoOAAccountLifetimeType,
  ProtoOAPositionStatus,
  ProtoOATradeSide,
  ProtoOAOrderType,
  ProtoOATimeInForce,
  ProtoOAOrderStatus,
  ProtoOAOrderTriggerMethod,
  ProtoOAExecutionType,
  ProtoOAChangeBonusType,
  ProtoOAChangeBalanceType,
  ProtoOADealStatus,
  ProtoOATrendbarPeriod,
  ProtoOAQuoteType,
  ProtoOAClientPermissionScope,
  ProtoOANotificationType,
  ProtoOAErrorCode,
  ProtoOALimitedRiskMarginCalculationStrategy,
  ProtoOAStopOutStrategy,
  ProtoOACrudOperation,
};

/** Fields that need normalising when read from JSON. */
export const FIELD_META: Readonly<Record<string, Readonly<Record<string, readonly [kind: 'e' | 'm' | 'l', type?: string]>>>> = {
  ProtoErrorRes: { maintenanceEndTimestamp: ['l'] },
  ProtoOAAccountAuthReq: { ctidTraderAccountId: ['l'] },
  ProtoOAAccountAuthRes: { ctidTraderAccountId: ['l'] },
  ProtoOAErrorRes: { ctidTraderAccountId: ['l'], maintenanceEndTimestamp: ['l'], retryAfter: ['l'] },
  ProtoOAAccountsTokenInvalidatedEvent: { ctidTraderAccountIds: ['l'] },
  ProtoOANewOrderReq: { ctidTraderAccountId: ['l'], symbolId: ['l'], orderType: ['e', 'ProtoOAOrderType'], tradeSide: ['e', 'ProtoOATradeSide'], volume: ['l'], timeInForce: ['e', 'ProtoOATimeInForce'], expirationTimestamp: ['l'], positionId: ['l'], relativeStopLoss: ['l'], relativeTakeProfit: ['l'], stopTriggerMethod: ['e', 'ProtoOAOrderTriggerMethod'], advancedTakeProfit: ['m', 'ProtoOAv1AdvancedTakeProfit'], breakEvenProtection: ['m', 'ProtoOAv1BreakEvenProtection'] },
  ProtoOAExecutionEvent: { ctidTraderAccountId: ['l'], executionType: ['e', 'ProtoOAExecutionType'], position: ['m', 'ProtoOAPosition'], order: ['m', 'ProtoOAOrder'], deal: ['m', 'ProtoOADeal'], bonusDepositWithdraw: ['m', 'ProtoOABonusDepositWithdraw'], depositWithdraw: ['m', 'ProtoOADepositWithdraw'] },
  ProtoOACancelOrderReq: { ctidTraderAccountId: ['l'], orderId: ['l'] },
  ProtoOAAmendOrderReq: { ctidTraderAccountId: ['l'], orderId: ['l'], volume: ['l'], expirationTimestamp: ['l'], relativeStopLoss: ['l'], relativeTakeProfit: ['l'], stopTriggerMethod: ['e', 'ProtoOAOrderTriggerMethod'], advancedTakeProfit: ['m', 'ProtoOAv1AdvancedTakeProfit'], breakEvenProtection: ['m', 'ProtoOAv1BreakEvenProtection'] },
  ProtoOAAmendPositionSLTPReq: { ctidTraderAccountId: ['l'], positionId: ['l'], stopLossTriggerMethod: ['e', 'ProtoOAOrderTriggerMethod'], advancedTakeProfit: ['m', 'ProtoOAv1AdvancedTakeProfit'], breakEvenProtection: ['m', 'ProtoOAv1BreakEvenProtection'] },
  ProtoOAClosePositionReq: { ctidTraderAccountId: ['l'], positionId: ['l'], volume: ['l'] },
  ProtoOATrailingSLChangedEvent: { ctidTraderAccountId: ['l'], positionId: ['l'], orderId: ['l'], utcLastUpdateTimestamp: ['l'] },
  ProtoOAAssetListReq: { ctidTraderAccountId: ['l'] },
  ProtoOAAssetListRes: { ctidTraderAccountId: ['l'], asset: ['m', 'ProtoOAAsset'] },
  ProtoOASymbolsListReq: { ctidTraderAccountId: ['l'] },
  ProtoOASymbolsListRes: { ctidTraderAccountId: ['l'], symbol: ['m', 'ProtoOALightSymbol'], archivedSymbol: ['m', 'ProtoOAArchivedSymbol'] },
  ProtoOASymbolByIdReq: { ctidTraderAccountId: ['l'], symbolId: ['l'] },
  ProtoOASymbolByIdRes: { ctidTraderAccountId: ['l'], symbol: ['m', 'ProtoOASymbol'], archivedSymbol: ['m', 'ProtoOAArchivedSymbol'] },
  ProtoOASymbolsForConversionReq: { ctidTraderAccountId: ['l'], firstAssetId: ['l'], lastAssetId: ['l'] },
  ProtoOASymbolsForConversionRes: { ctidTraderAccountId: ['l'], symbol: ['m', 'ProtoOALightSymbol'] },
  ProtoOASymbolChangedEvent: { ctidTraderAccountId: ['l'], symbolId: ['l'] },
  ProtoOAAssetClassListReq: { ctidTraderAccountId: ['l'] },
  ProtoOAAssetClassListRes: { ctidTraderAccountId: ['l'], assetClass: ['m', 'ProtoOAAssetClass'] },
  ProtoOATraderReq: { ctidTraderAccountId: ['l'] },
  ProtoOATraderRes: { ctidTraderAccountId: ['l'], trader: ['m', 'ProtoOATrader'] },
  ProtoOATraderUpdatedEvent: { ctidTraderAccountId: ['l'], trader: ['m', 'ProtoOATrader'] },
  ProtoOAReconcileReq: { ctidTraderAccountId: ['l'] },
  ProtoOAReconcileRes: { ctidTraderAccountId: ['l'], position: ['m', 'ProtoOAPosition'], order: ['m', 'ProtoOAOrder'] },
  ProtoOAOrderErrorEvent: { ctidTraderAccountId: ['l'], orderId: ['l'], positionId: ['l'] },
  ProtoOADealListReq: { ctidTraderAccountId: ['l'], fromTimestamp: ['l'], toTimestamp: ['l'] },
  ProtoOADealListRes: { ctidTraderAccountId: ['l'], deal: ['m', 'ProtoOADeal'] },
  ProtoOAOrderListReq: { ctidTraderAccountId: ['l'], fromTimestamp: ['l'], toTimestamp: ['l'] },
  ProtoOAOrderListRes: { ctidTraderAccountId: ['l'], order: ['m', 'ProtoOAOrder'] },
  ProtoOAExpectedMarginReq: { ctidTraderAccountId: ['l'], symbolId: ['l'], volume: ['l'] },
  ProtoOAExpectedMarginRes: { ctidTraderAccountId: ['l'], margin: ['m', 'ProtoOAExpectedMargin'] },
  ProtoOAMarginChangedEvent: { ctidTraderAccountId: ['l'], positionId: ['l'], usedMargin: ['l'] },
  ProtoOACashFlowHistoryListReq: { ctidTraderAccountId: ['l'], fromTimestamp: ['l'], toTimestamp: ['l'] },
  ProtoOACashFlowHistoryListRes: { ctidTraderAccountId: ['l'], depositWithdraw: ['m', 'ProtoOADepositWithdraw'] },
  ProtoOAGetAccountListByAccessTokenRes: { permissionScope: ['e', 'ProtoOAClientPermissionScope'], ctidTraderAccount: ['m', 'ProtoOACtidTraderAccount'] },
  ProtoOARefreshTokenRes: { expiresIn: ['l'] },
  ProtoOASubscribeSpotsReq: { ctidTraderAccountId: ['l'], symbolId: ['l'] },
  ProtoOASubscribeSpotsRes: { ctidTraderAccountId: ['l'], subscribedSymbolId: ['l'] },
  ProtoOAUnsubscribeSpotsReq: { ctidTraderAccountId: ['l'], symbolId: ['l'] },
  ProtoOAUnsubscribeSpotsRes: { ctidTraderAccountId: ['l'] },
  ProtoOASpotEvent: { ctidTraderAccountId: ['l'], symbolId: ['l'], bid: ['l'], ask: ['l'], trendbar: ['m', 'ProtoOATrendbar'], sessionClose: ['l'], timestamp: ['l'] },
  ProtoOASubscribeLiveTrendbarReq: { ctidTraderAccountId: ['l'], period: ['e', 'ProtoOATrendbarPeriod'], symbolId: ['l'] },
  ProtoOASubscribeLiveTrendbarRes: { ctidTraderAccountId: ['l'] },
  ProtoOAUnsubscribeLiveTrendbarReq: { ctidTraderAccountId: ['l'], period: ['e', 'ProtoOATrendbarPeriod'], symbolId: ['l'] },
  ProtoOAUnsubscribeLiveTrendbarRes: { ctidTraderAccountId: ['l'] },
  ProtoOAGetTrendbarsReq: { ctidTraderAccountId: ['l'], fromTimestamp: ['l'], toTimestamp: ['l'], period: ['e', 'ProtoOATrendbarPeriod'], symbolId: ['l'] },
  ProtoOAGetTrendbarsRes: { ctidTraderAccountId: ['l'], period: ['e', 'ProtoOATrendbarPeriod'], timestamp: ['l'], trendbar: ['m', 'ProtoOATrendbar'], symbolId: ['l'] },
  ProtoOAGetTickDataReq: { ctidTraderAccountId: ['l'], symbolId: ['l'], type: ['e', 'ProtoOAQuoteType'], fromTimestamp: ['l'], toTimestamp: ['l'] },
  ProtoOAGetTickDataRes: { ctidTraderAccountId: ['l'], tickData: ['m', 'ProtoOATickData'] },
  ProtoOAGetCtidProfileByTokenRes: { profile: ['m', 'ProtoOACtidProfile'] },
  ProtoOADepthEvent: { ctidTraderAccountId: ['l'], symbolId: ['l'], newQuotes: ['m', 'ProtoOADepthQuote'], deletedQuotes: ['l'] },
  ProtoOASubscribeDepthQuotesReq: { ctidTraderAccountId: ['l'], symbolId: ['l'] },
  ProtoOASubscribeDepthQuotesRes: { ctidTraderAccountId: ['l'] },
  ProtoOAUnsubscribeDepthQuotesReq: { ctidTraderAccountId: ['l'], symbolId: ['l'] },
  ProtoOAUnsubscribeDepthQuotesRes: { ctidTraderAccountId: ['l'] },
  ProtoOASymbolCategoryListReq: { ctidTraderAccountId: ['l'] },
  ProtoOASymbolCategoryListRes: { ctidTraderAccountId: ['l'], symbolCategory: ['m', 'ProtoOASymbolCategory'] },
  ProtoOAAccountLogoutReq: { ctidTraderAccountId: ['l'] },
  ProtoOAAccountLogoutRes: { ctidTraderAccountId: ['l'] },
  ProtoOAAccountDisconnectEvent: { ctidTraderAccountId: ['l'] },
  ProtoOAMarginCallListReq: { ctidTraderAccountId: ['l'] },
  ProtoOAMarginCallListRes: { marginCall: ['m', 'ProtoOAMarginCall'] },
  ProtoOAMarginCallUpdateReq: { ctidTraderAccountId: ['l'], marginCall: ['m', 'ProtoOAMarginCall'] },
  ProtoOAMarginCallUpdateEvent: { ctidTraderAccountId: ['l'], marginCall: ['m', 'ProtoOAMarginCall'] },
  ProtoOAMarginCallTriggerEvent: { ctidTraderAccountId: ['l'], marginCall: ['m', 'ProtoOAMarginCall'] },
  ProtoOAGetDynamicLeverageByIDReq: { ctidTraderAccountId: ['l'], leverageId: ['l'] },
  ProtoOAGetDynamicLeverageByIDRes: { ctidTraderAccountId: ['l'], leverage: ['m', 'ProtoOADynamicLeverage'] },
  ProtoOADealListByPositionIdReq: { ctidTraderAccountId: ['l'], positionId: ['l'], fromTimestamp: ['l'], toTimestamp: ['l'] },
  ProtoOADealListByPositionIdRes: { ctidTraderAccountId: ['l'], deal: ['m', 'ProtoOADeal'] },
  ProtoOAOrderDetailsReq: { ctidTraderAccountId: ['l'], orderId: ['l'] },
  ProtoOAOrderDetailsRes: { ctidTraderAccountId: ['l'], order: ['m', 'ProtoOAOrder'], deal: ['m', 'ProtoOADeal'] },
  ProtoOAOrderListByPositionIdReq: { ctidTraderAccountId: ['l'], positionId: ['l'], fromTimestamp: ['l'], toTimestamp: ['l'] },
  ProtoOAOrderListByPositionIdRes: { ctidTraderAccountId: ['l'], order: ['m', 'ProtoOAOrder'] },
  ProtoOADealOffsetListReq: { ctidTraderAccountId: ['l'], dealId: ['l'] },
  ProtoOADealOffsetListRes: { ctidTraderAccountId: ['l'], offsetBy: ['m', 'ProtoOADealOffset'], offsetting: ['m', 'ProtoOADealOffset'] },
  ProtoOAGetPositionUnrealizedPnLReq: { ctidTraderAccountId: ['l'] },
  ProtoOAGetPositionUnrealizedPnLRes: { ctidTraderAccountId: ['l'], positionUnrealizedPnL: ['m', 'ProtoOAPositionUnrealizedPnL'] },
  ProtoOAv1PnLChangeEvent: { ctidTraderAccountId: ['l'], grossUnrealizedPnL: ['l'], netUnrealizedPnL: ['l'] },
  ProtoOAv1PnLChangeSubscribeReq: { ctidTraderAccountId: ['l'] },
  ProtoOAv1PnLChangeSubscribeRes: { ctidTraderAccountId: ['l'] },
  ProtoOAv1PnLChangeUnSubscribeReq: { ctidTraderAccountId: ['l'] },
  ProtoOAv1PnLChangeUnSubscribeRes: { ctidTraderAccountId: ['l'] },
  ProtoOAv1SubscribeExecutionEventsReq: { ctidTraderAccountId: ['l'], executionTypes: ['e', 'ProtoOAExecutionType'] },
  ProtoOAv1SubscribeExecutionEventsRes: { ctidTraderAccountId: ['l'] },
  ProtoOATraderGetGSLScheduleReq: { ctidTraderAccountId: ['l'], scheduleId: ['l'] },
  ProtoOATraderGetGSLScheduleRes: { ctidTraderAccountId: ['l'], schedule: ['m', 'ProtoOAGSLSchedule'] },
  ProtoOAGSLScheduleChangedEvent: { ctidTraderAccountId: ['l'], schedule: ['m', 'ProtoOAGSLSchedule'], operation: ['e', 'ProtoOACrudOperation'] },
  ProtoOAAsset: { assetId: ['l'] },
  ProtoOASymbol: { symbolId: ['l'], swapRollover3Days: ['e', 'ProtoOADayOfWeek'], maxVolume: ['l'], minVolume: ['l'], stepVolume: ['l'], maxExposure: ['l'], schedule: ['m', 'ProtoOAInterval'], commission: ['l'], commissionType: ['e', 'ProtoOACommissionType'], gslCharge: ['l'], distanceSetIn: ['e', 'ProtoOASymbolDistanceType'], minCommission: ['l'], minCommissionType: ['e', 'ProtoOAMinCommissionType'], rolloverCommission: ['l'], tradingMode: ['e', 'ProtoOATradingMode'], rolloverCommission3Days: ['e', 'ProtoOADayOfWeek'], swapCalculationType: ['e', 'ProtoOASwapCalculationType'], lotSize: ['l'], preciseTradingCommissionRate: ['l'], preciseMinCommission: ['l'], holiday: ['m', 'ProtoOAHoliday'], leverageId: ['l'], gslScheduleId: ['l'] },
  ProtoOALightSymbol: { symbolId: ['l'], baseAssetId: ['l'], quoteAssetId: ['l'], symbolCategoryId: ['l'] },
  ProtoOAArchivedSymbol: { symbolId: ['l'], utcLastUpdateTimestamp: ['l'] },
  ProtoOASymbolCategory: { id: ['l'], assetClassId: ['l'] },
  ProtoOATrader: { ctidTraderAccountId: ['l'], balance: ['l'], balanceVersion: ['l'], managerBonus: ['l'], ibBonus: ['l'], nonWithdrawableBonus: ['l'], accessRights: ['e', 'ProtoOAAccessRights'], depositAssetId: ['l'], totalMarginCalculationType: ['e', 'ProtoOATotalMarginCalculationType'], traderLogin: ['l'], accountType: ['e', 'ProtoOAAccountType'], registrationTimestamp: ['l'], limitedRiskMarginCalculationStrategy: ['e', 'ProtoOALimitedRiskMarginCalculationStrategy'], stopOutStrategy: ['e', 'ProtoOAStopOutStrategy'], accountLifetimeType: ['e', 'ProtoOAAccountLifetimeType'] },
  ProtoOAv1AdvancedTakeProfit: { relativeTakeProfit: ['l'], volume: ['l'] },
  ProtoOAPosition: { positionId: ['l'], tradeData: ['m', 'ProtoOATradeData'], positionStatus: ['e', 'ProtoOAPositionStatus'], swap: ['l'], utcLastUpdateTimestamp: ['l'], commission: ['l'], mirroringCommission: ['l'], usedMargin: ['l'], stopLossTriggerMethod: ['e', 'ProtoOAOrderTriggerMethod'], advancedTakeProfit: ['m', 'ProtoOAv1AdvancedTakeProfit'], breakEvenProtection: ['m', 'ProtoOAv1BreakEvenProtection'] },
  ProtoOATradeData: { symbolId: ['l'], volume: ['l'], tradeSide: ['e', 'ProtoOATradeSide'], openTimestamp: ['l'], closeTimestamp: ['l'] },
  ProtoOAOrder: { orderId: ['l'], tradeData: ['m', 'ProtoOATradeData'], orderType: ['e', 'ProtoOAOrderType'], orderStatus: ['e', 'ProtoOAOrderStatus'], expirationTimestamp: ['l'], executedVolume: ['l'], utcLastUpdateTimestamp: ['l'], slippageInPoints: ['l'], timeInForce: ['e', 'ProtoOATimeInForce'], positionId: ['l'], relativeStopLoss: ['l'], relativeTakeProfit: ['l'], stopTriggerMethod: ['e', 'ProtoOAOrderTriggerMethod'], advancedTakeProfit: ['m', 'ProtoOAv1AdvancedTakeProfit'], breakEvenProtection: ['m', 'ProtoOAv1BreakEvenProtection'] },
  ProtoOABonusDepositWithdraw: { operationType: ['e', 'ProtoOAChangeBonusType'], bonusHistoryId: ['l'], managerBonus: ['l'], managerDelta: ['l'], ibBonus: ['l'], ibDelta: ['l'], changeBonusTimestamp: ['l'], introducingBrokerId: ['l'] },
  ProtoOADepositWithdraw: { operationType: ['e', 'ProtoOAChangeBalanceType'], balanceHistoryId: ['l'], balance: ['l'], delta: ['l'], changeBalanceTimestamp: ['l'], balanceVersion: ['l'], equity: ['l'] },
  ProtoOADeal: { dealId: ['l'], orderId: ['l'], positionId: ['l'], volume: ['l'], filledVolume: ['l'], symbolId: ['l'], createTimestamp: ['l'], executionTimestamp: ['l'], utcLastUpdateTimestamp: ['l'], tradeSide: ['e', 'ProtoOATradeSide'], dealStatus: ['e', 'ProtoOADealStatus'], commission: ['l'], closePositionDetail: ['m', 'ProtoOAClosePositionDetail'] },
  ProtoOADealOffset: { dealId: ['l'], volume: ['l'], executionTimestamp: ['l'] },
  ProtoOAClosePositionDetail: { grossProfit: ['l'], swap: ['l'], commission: ['l'], balance: ['l'], closedVolume: ['l'], balanceVersion: ['l'], pnlConversionFee: ['l'] },
  ProtoOATrendbar: { volume: ['l'], period: ['e', 'ProtoOATrendbarPeriod'], low: ['l'], deltaOpen: ['l'], deltaClose: ['l'], deltaHigh: ['l'] },
  ProtoOAExpectedMargin: { volume: ['l'], buyMargin: ['l'], sellMargin: ['l'] },
  ProtoOATickData: { timestamp: ['l'], tick: ['l'] },
  ProtoOACtidProfile: { userId: ['l'] },
  ProtoOACtidTraderAccount: { ctidTraderAccountId: ['l'], traderLogin: ['l'], lastClosingDealTimestamp: ['l'], lastBalanceUpdateTimestamp: ['l'] },
  ProtoOAAssetClass: { id: ['l'] },
  ProtoOADepthQuote: { id: ['l'], size: ['l'], bid: ['l'], ask: ['l'] },
  ProtoOAMarginCall: { marginCallType: ['e', 'ProtoOANotificationType'], utcLastUpdateTimestamp: ['l'] },
  ProtoOAHoliday: { holidayId: ['l'], holidayDate: ['l'] },
  ProtoOADynamicLeverage: { leverageId: ['l'], tiers: ['m', 'ProtoOADynamicLeverageTier'] },
  ProtoOADynamicLeverageTier: { volume: ['l'] },
  ProtoOAGSLSchedule: { scheduleId: ['l'], tiers: ['m', 'ProtoOAGSLScheduleTier'] },
  ProtoOAPositionUnrealizedPnL: { positionId: ['l'], grossUnrealizedPnL: ['l'], netUnrealizedPnL: ['l'] },
  ProtoOAv1BreakEvenProtection: { triggerPricePips: ['l'], additionalDistancePips: ['l'] },
};
