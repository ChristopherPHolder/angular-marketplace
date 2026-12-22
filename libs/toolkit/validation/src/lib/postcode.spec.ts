import { checkPostcode } from './postcode';

describe(checkPostcode, () => {
  it.each([
    ['1010', 'AT', '1010'],
    ['sw1a1aa', 'GB', 'SW1A 1AA'],
    ['1012-ab', 'NL', '1012 AB'],
    ['00950', 'PL', '00-950'],
    ['90210', 'US', '90210'],
    ['902101234', 'US', '90210-1234'],
  ])('writes %s the way %s does', (text, country, value) => {
    expect(checkPostcode(text, country)).toEqual({ valid: true, value });
  });

  it('refuses the shape of another country', () => {
    expect(checkPostcode('SW1A 1AA', 'DE')).toEqual({
      valid: false,
      reason: 'wrong-shape',
    });
  });

  it('does not insist where there are no postcodes', () => {
    expect(checkPostcode('', 'HK')).toEqual({ valid: true, value: '' });
  });
});
