import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DayRange } from '@marketplace/toolkit/dates';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { DateRangePicker } from './date-range-picker';

describe(DateRangePicker, () => {
  it('takes two presses for a range, then closes', async () => {
    const { value, openCalendar, pressDay } = await mountDateRangePicker();
    await openCalendar();

    await pressDay('Monday, May 4, 2026');
    expect(value()).toBeNull();
    await pressDay('Thursday, May 7, 2026');

    expect(value()).toEqual({ from: '2026-05-04', to: '2026-05-07' });
    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
  });

  it('starts again when the second day is earlier', async () => {
    const { value, openCalendar, pressDay } = await mountDateRangePicker();
    await openCalendar();

    await pressDay('Thursday, May 7, 2026');
    await pressDay('Monday, May 4, 2026');
    await pressDay('Tuesday, May 5, 2026');

    expect(value()).toEqual({ from: '2026-05-04', to: '2026-05-05' });
  });

  it('does not go across a day that is taken', async () => {
    const { value, openCalendar, pressDay, getFields } =
      await mountDateRangePicker();
    await openCalendar();

    await pressDay('Thursday, May 7, 2026');
    await pressDay('Friday, May 15, 2026');

    await expect.poll(getFields).toEqual(['2026-05-15', '']);
    expect(value()).toBeNull();
  });

  it('keeps what was typed when it is not a range', async () => {
    const { value, typeDay, getFields } = await mountDateRangePicker();

    typeDay('From', '2026-05-07');
    typeDay('To', '2026-05-04');

    await expect
      .poll(() => screen.getByLabelText('From').ariaInvalid)
      .toBe('true');
    expect(getFields()).toEqual(['2026-05-07', '2026-05-04']);
    expect(value()).toBeNull();
  });

  it('fills both days from a preset', async () => {
    const { value, openCalendar } = await mountDateRangePicker();
    await openCalendar();

    await userEvent.click(screen.getByRole('button', { name: 'Weekend' }));

    expect(value()).toEqual({ from: '2026-05-02', to: '2026-05-03' });
  });
});

/** May 10, 2026 is taken. */
async function mountDateRangePicker() {
  const value = signal<DayRange | null>(null);

  TestBed.createComponent(DateRangePicker, {
    bindings: [
      twoWayBinding('value', value),
      inputBinding('earliest', () => '2026-05-01'),
      inputBinding('latest', () => '2026-05-31'),
      inputBinding('unavailable', () => (day: string) => day === '2026-05-10'),
      inputBinding('presets', () => [
        { label: 'Weekend', range: { from: '2026-05-02', to: '2026-05-03' } },
      ]),
      inputBinding('fromLabel', () => 'From'),
      inputBinding('toLabel', () => 'To'),
      inputBinding('openLabel', () => 'Open calendar'),
      inputBinding('previousLabel', () => 'Previous'),
      inputBinding('nextLabel', () => 'Next'),
    ],
  });
  await screen.findByLabelText('From');

  return {
    value,
    openCalendar: async () => {
      await userEvent.click(
        screen.getByRole('button', { name: 'Open calendar' }),
      );
      await screen.findByRole('dialog');
    },
    pressDay: (name: string) =>
      userEvent.click(screen.getByRole('button', { name })),
    typeDay: (label: string, value: string) =>
      fireEvent.input(screen.getByLabelText(label), { target: { value } }),
    getFields: () =>
      ['From', 'To'].map(
        (label) => screen.getByLabelText<HTMLInputElement>(label).value,
      ),
  };
}
