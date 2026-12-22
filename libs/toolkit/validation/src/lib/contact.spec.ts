import { checkEmail, checkPhone } from './contact';

describe(checkEmail, () => {
  it('cleans up without touching the name', () => {
    expect(checkEmail('  Ada.L+shop@Mail.Example ')).toEqual({
      valid: true,
      value: 'Ada.L+shop@mail.example',
    });
  });

  it.each([
    ['', 'empty'],
    ['ada.mail.example', 'no-at-sign'],
    ['ada@mail', 'no-domain'],
    ['ada@mail..example', 'no-domain'],
    ['ada@mail.example, bo@mail.example', 'not-allowed-character'],
    [`${'a'.repeat(250)}@mail.example`, 'too-long'],
  ])('says what is wrong with "%s"', (email, reason) => {
    expect(checkEmail(email)).toEqual({ valid: false, reason });
  });
});

describe(checkPhone, () => {
  it.each(['0660 123 45 67', '+43 (0) 660 / 1234567', '0043 660 123-4567'])(
    'understands %s',
    (phone) => {
      expect(checkPhone(phone, '43')).toEqual({
        valid: true,
        value: '+436601234567',
      });
    },
  );

  it.each([
    [' ', 'empty'],
    ['call me', 'not-allowed-character'],
    ['0660', 'too-short'],
    ['+43 660 1234 5678 9012 3', 'too-long'],
  ])('says what is wrong with "%s"', (phone, reason) => {
    expect(checkPhone(phone, '43')).toEqual({ valid: false, reason });
  });
});
