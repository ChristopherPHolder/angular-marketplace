// @vitest-environment node
import { codeAt, linkFor, newKey, periodOf } from './time-codes';

describe('time codes', () => {
  // From the standard, which shows eight digits; the last six are the same.
  it.each([
    [59, '287082'],
    [1111111109, '081804'],
    [1234567890, '005924'],
    [2000000000, '279037'],
  ])('are what the standard says after %i seconds', (seconds, code) => {
    // `12345678901234567890` in the letters such a key is written in.
    const key = 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ';

    expect(codeAt(key, periodOf(seconds * 1000))).toBe(code);
  });

  it('come from a key that nobody else has', () => {
    expect(newKey()).toMatch(/^[A-Z2-7]{32}$/);
    expect(newKey()).not.toBe(newKey());
  });

  it('are set up with a link', () => {
    expect(linkFor('KEY', 'Lot & Linden', 'Ada Field')).toBe(
      'otpauth://totp/Lot%20%26%20Linden:Ada%20Field?secret=KEY&issuer=Lot%20%26%20Linden',
    );
  });
});
