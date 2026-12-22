import { checkIban, formatIban } from './iban';

// The examples every IBAN documentation uses. They belong to nobody.
describe(checkIban, () => {
  it.each(['DE89 3704 0044 0532 0130 00', 'gb82 west 1234 5698 7654 32'])(
    'accepts %s',
    (iban) => {
      expect(checkIban(iban).valid).toBe(true);
    },
  );

  it.each([
    ['', 'empty'],
    ['0532013000', 'not-an-iban'],
    ['XX89 3704 0044', 'unknown-country'],
    ['DE89 3704 0044 0532 0130', 'wrong-length'],
    ['DE89 3704 0044 0532 0310 00', 'typing-mistake'],
  ])('says what is wrong with "%s"', (iban, reason) => {
    expect(checkIban(iban)).toEqual({ valid: false, reason });
  });
});

describe(formatIban, () => {
  it('writes groups of four', () => {
    expect(formatIban('DE89370400440532013000')).toBe(
      'DE89 3704 0044 0532 0130 00',
    );
  });
});
