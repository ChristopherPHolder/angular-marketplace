import { readClaims, writeClaims } from './claims';

describe(readClaims, () => {
  it('reads names from everywhere', () => {
    const claims = {
      sub: '7',
      name: 'Zoë Łęcka 🙂',
      email: 'zoe@mail.invalid',
    };

    expect(readClaims(writeClaims(claims))).toEqual(claims);
  });
});
