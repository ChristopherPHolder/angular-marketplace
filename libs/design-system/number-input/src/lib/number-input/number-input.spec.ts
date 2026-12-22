import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { NumberInput } from './number-input';

describe(NumberInput, () => {
  it('steps with buttons up to the limit', async () => {
    const { getField, value } = mountNumberInput(9);
    const more = await screen.findByRole<HTMLButtonElement>('button', {
      name: 'More',
    });

    await userEvent.click(more);

    await expect.poll(() => more.disabled).toBe(true);
    expect(getField().value).toBe('10');
    expect(value()).toBe(10);
  });

  it('steps with arrow keys without rounding errors', async () => {
    const { getField, value } = mountNumberInput(0.1, 0.1);
    await expect.poll(() => getField().value).toBe('0.1');

    await userEvent.type(getField(), '{ArrowUp}{ArrowUp}');

    expect(value()).toBe(0.3);
  });

  it('understands a decimal comma and keeps it while typing', async () => {
    const { getField, value } = mountNumberInput(null);
    await screen.findByRole('spinbutton', { name: 'Quantity' });

    await userEvent.type(getField(), '2,5');

    expect(value()).toBe(2.5);
    expect(getField().value).toBe('2,5');
  });

  it('brings a number into range when leaving the field', async () => {
    const { getField, value } = mountNumberInput(null);
    await screen.findByRole('spinbutton', { name: 'Quantity' });

    await userEvent.type(getField(), '99');
    await userEvent.tab();

    await expect.poll(() => getField().value).toBe('10');
    expect(value()).toBe(10);
  });

  it('keeps the last number and says so when it can not read the text', async () => {
    const { getField, value } = mountNumberInput(4);
    await expect.poll(() => getField().value).toBe('4');

    await userEvent.type(getField(), 'x');

    await expect.poll(() => getField().ariaInvalid).toBe('true');
    expect(value()).toBe(4);
  });

  it('has no value once it is emptied', async () => {
    const { getField, value } = mountNumberInput(4);
    await screen.findByRole('spinbutton', { name: 'Quantity' });

    await userEvent.clear(getField());

    expect(value()).toBeNull();
  });
});

function mountNumberInput(initialValue: number | null, step = 1) {
  const value = signal(initialValue);

  TestBed.createComponent(NumberInput, {
    bindings: [
      twoWayBinding('value', value),
      inputBinding('min', () => 0),
      inputBinding('max', () => 10),
      inputBinding('step', () => step),
      inputBinding('label', () => 'Quantity'),
      inputBinding('decreaseLabel', () => 'Less'),
      inputBinding('increaseLabel', () => 'More'),
    ],
  });

  return {
    value,
    getField: () =>
      screen.getByRole<HTMLInputElement>('spinbutton', { name: 'Quantity' }),
  };
}
