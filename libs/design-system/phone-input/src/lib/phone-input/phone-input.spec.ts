import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import type { PhoneCountry } from '../phone-number';
import { PhoneInput } from './phone-input';

describe(PhoneInput, () => {
  it('keeps the international number and leaves the text as typed', async () => {
    const { findNumber, phone } = mountPhoneInput();
    const number = await findNumber();

    await userEvent.type(number, '0664/123');

    expect(phone()).toBe('+43664123');
    expect(number.value).toBe('0664/123');
  });

  it('recognizes the country of a pasted number', async () => {
    const { findNumber, getCountry, phone } = mountPhoneInput();

    await userEvent.click(await findNumber());
    await userEvent.paste('+49 30 1234567');

    await expect.poll(() => getCountry().value).toBe('DE');
    expect(phone()).toBe('+49301234567');
    expect((await findNumber()).value).toBe('301 234 567');
  });

  it('moves the number to another country', async () => {
    const { findNumber, getCountry, phone } = mountPhoneInput();
    await userEvent.type(await findNumber(), '555 0100');

    await userEvent.selectOptions(getCountry(), 'CA');

    expect(phone()).toBe('+15550100');
    await expect.poll(() => getCountry().value).toBe('CA');
  });

  it('shows a number that comes from outside', async () => {
    const { findNumber, getCountry, phone } = mountPhoneInput();
    const number = await findNumber();

    phone.set('+390612345');

    await expect.poll(() => number.value).toBe('061 2345');
    expect(getCountry().value).toBe('IT');
  });

  it('keeps a leading zero where it belongs to the number', async () => {
    const { findNumber, getCountry, phone } = mountPhoneInput();
    const number = await findNumber();

    await userEvent.selectOptions(getCountry(), 'IT');
    await userEvent.type(number, '06 123');

    expect(phone()).toBe('+3906123');
  });
});

const COUNTRIES: readonly PhoneCountry[] = [
  { code: 'AT', name: 'Austria', dialCode: '43' },
  { code: 'DE', name: 'Germany', dialCode: '49' },
  { code: 'IT', name: 'Italy', dialCode: '39', trunkPrefix: '' },
  { code: 'US', name: 'United States', dialCode: '1', trunkPrefix: '1' },
  { code: 'CA', name: 'Canada', dialCode: '1', trunkPrefix: '1' },
];

function mountPhoneInput() {
  const phone = signal('');

  TestBed.createComponent(PhoneInput, {
    bindings: [
      twoWayBinding('value', phone),
      inputBinding('countries', () => COUNTRIES),
      inputBinding('countryLabel', () => 'Country'),
      inputBinding('numberLabel', () => 'Phone number'),
    ],
  });

  return {
    phone,
    findNumber: () =>
      screen.findByRole<HTMLInputElement>('textbox', { name: 'Phone number' }),
    getCountry: () =>
      screen.getByRole<HTMLSelectElement>('combobox', { name: 'Country' }),
  };
}
