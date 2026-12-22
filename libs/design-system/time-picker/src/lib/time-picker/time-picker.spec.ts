import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { TimePicker } from './time-picker';

describe(TimePicker, () => {
  it('offers the slots between two times', async () => {
    mountSlots();

    await expect
      .poll(getSlots)
      .toEqual(['9:00 AM', '9:45 AM', '10:30 AM', '11:15 AM']);
  });

  it('writes times the way the language does', async () => {
    const { locale } = mountSlots();

    locale.set('de');

    await expect.poll(getSlots).toEqual(['09:00', '09:45', '10:30', '11:15']);
  });

  it('picks a slot', async () => {
    const { time } = mountSlots();

    await userEvent.click(
      await screen.findByRole('radio', { name: '9:45 AM' }),
    );

    expect(time()).toBe('09:45');
  });

  it('does not pick a slot that is taken', async () => {
    const { time } = mountSlots();

    await userEvent.click(
      await screen.findByRole('radio', { name: '10:30 AM' }),
    );

    expect(time()).toBe('');
  });

  it('takes a typed time', async () => {
    const time = signal('14:00');
    TestBed.createComponent(TimePicker, {
      bindings: [
        inputBinding('label', () => 'Opens at'),
        twoWayBinding('value', time),
      ],
    });
    const field = await screen.findByLabelText<HTMLInputElement>('Opens at');
    await expect.poll(() => field.value).toBe('14:00');

    fireEvent.input(field, { target: { value: '15:30' } });

    expect(time()).toBe('15:30');
  });
});

function mountSlots() {
  const time = signal('');
  const locale = signal('en-US');
  TestBed.createComponent(TimePicker, {
    bindings: [
      inputBinding('look', () => 'slots'),
      inputBinding('label', () => 'Viewing'),
      inputBinding('min', () => '09:00'),
      inputBinding('max', () => '11:30'),
      inputBinding('step', () => 45),
      inputBinding('unavailable', () => ['10:30']),
      inputBinding('locale', locale),
      twoWayBinding('value', time),
    ],
  });
  return { time, locale };
}

function getSlots() {
  return screen
    .getAllByRole('radio')
    .map((slot) =>
      slot.closest('label')?.textContent?.trim().replace(/\s/, ' '),
    );
}
