// The Open API sends prices, volumes and money as scaled integers.
// These helpers convert between protocol values and plain numbers.

/** Prices in events and relative price fields are in 1/100000 of a unit. */
export const PRICE_SCALE = 100000;

/** Volumes are in 0.01 of a unit. */
export const VOLUME_SCALE = 100;

/**
 * Converts a protocol price (for example a spot bid of 123000) to a real
 * price (1.23). Pass the symbol's `digits` to round to its precision.
 */
export function priceFromProtocol(value: number, digits?: number): number {
  const price = value / PRICE_SCALE;
  return digits === undefined ? price : roundTo(price, digits);
}

/** Converts a real price distance (0.0020) to a relative protocol value (200). */
export function priceToProtocol(price: number): number {
  return Math.round(price * PRICE_SCALE);
}

/** Converts a protocol volume (1000) to units (10). */
export function volumeFromProtocol(value: number): number {
  return value / VOLUME_SCALE;
}

/** Converts a volume in units (10) to a protocol volume (1000). */
export function volumeToProtocol(units: number): number {
  return Math.round(units * VOLUME_SCALE);
}

/**
 * Converts a protocol money value using its `moneyDigits` exponent:
 * 10053099944 with moneyDigits 8 is 100.53099944. Balances sent without
 * `moneyDigits` are in cents, so the default is 2.
 */
export function moneyFromProtocol(value: number, moneyDigits = 2): number {
  return value / 10 ** moneyDigits;
}

function roundTo(value: number, digits: number): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}
