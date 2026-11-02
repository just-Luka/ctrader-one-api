import { describe, expect, it } from 'vitest';
import {
  MESSAGE_NAME,
  moneyFromProtocol,
  PAYLOAD_TYPE,
  priceFromProtocol,
  priceToProtocol,
  volumeFromProtocol,
  volumeToProtocol,
} from '../src/index.js';

describe('units', () => {
  it('converts prices, using the examples from the proto comments', () => {
    expect(priceFromProtocol(123000)).toBe(1.23);
    expect(priceFromProtocol(53423782)).toBe(534.23782);
    expect(priceFromProtocol(108512, 3)).toBe(1.085);
    expect(priceToProtocol(0.002)).toBe(200);
  });

  it('converts volumes: 1000 in protocol means 10.00 units', () => {
    expect(volumeFromProtocol(1000)).toBe(10);
    expect(volumeToProtocol(10)).toBe(1000);
    expect(volumeToProtocol(0.07)).toBe(7);
  });

  it('converts money with moneyDigits, defaulting to cents', () => {
    expect(moneyFromProtocol(10053099944, 8)).toBe(100.53099944);
    expect(moneyFromProtocol(1005309)).toBe(10053.09);
  });
});

describe('generated messages', () => {
  it('maps payload types both ways', () => {
    expect(PAYLOAD_TYPE.ProtoOAApplicationAuthReq).toBe(2100);
    expect(PAYLOAD_TYPE.ProtoHeartbeatEvent).toBe(51);
    expect(MESSAGE_NAME[2126]).toBe('ProtoOAExecutionEvent');
    for (const [name, type] of Object.entries(PAYLOAD_TYPE)) expect(MESSAGE_NAME[type]).toBe(name);
  });
});
