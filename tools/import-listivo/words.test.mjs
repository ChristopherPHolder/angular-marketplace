import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  openNumberIn,
  toNumber,
  toText,
  unwrap,
  withoutContacts,
} from './words.mjs';

test('leaves out how to reach somebody', () => {
  assert.equal(
    withoutContacts('Informes al 999 123 4567 o +52 1 (999) 123-45-67.'),
    'Informes al o .',
  );
  assert.equal(
    withoutContacts(
      'Escribe a ana.ruiz@mail.example o https://wa.me/529991234567',
    ),
    'Escribe a o',
  );
});

test('knows only the number that everybody can see', () => {
  const open = '<a href="https://wa.me/529991234567?text=Hola">WhatsApp</a>';

  assert.equal(openNumberIn(open), '+529991234567');
  assert.equal(
    openNumberIn('<a href="https://wa.me/52">WhatsApp</a>'),
    undefined,
  );
  assert.equal(openNumberIn('<lst-phone :user-id="91">'), undefined);
});

test('keeps prices, years and sizes', () => {
  const text = 'Precio $1,150,000 MXN, modelo 2018, 27 pies, 300 HP';
  assert.equal(withoutContacts(text), text);
});

test('reads what people see', () => {
  assert.equal(
    toText('<p>Uno &amp; dos</p>\n<ul><li>Radar</li><li>GPS</li></ul>'),
    'Uno & dos\n• Radar\n• GPS',
  );
});

test('puts a wrapped sentence together again', () => {
  assert.equal(
    unwrap('No continúes\nusando el sitio.\nCookies:\nel sitio usa cookies.'),
    'No continúes usando el sitio.\nCookies:\nel sitio usa cookies.',
  );
});

test('knows a wrapped line by the small word at its end', () => {
  assert.equal(
    unwrap('Las reglas de\nMéxico Marino.\nMotor de 300 hp\nRadar'),
    'Las reglas de México Marino.\nMotor de 300 hp\nRadar',
  );
});

test('finds the number in an answer', () => {
  assert.equal(toNumber(' $27,000'), 27000);
  assert.equal(toNumber('300 por motor'), 300);
  assert.equal(toNumber('8.5 MH'), 8.5);
  assert.equal(toNumber('consultar'), undefined);
});
