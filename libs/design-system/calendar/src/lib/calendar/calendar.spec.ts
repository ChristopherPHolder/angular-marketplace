import {
  inputBinding,
  outputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Calendar } from './calendar';

describe(Calendar, () => {
  it('opens on the month of the value', async () => {
    const { value } = await mountCalendar();

    value.set('2026-07-04');

    expect(
      await screen.findByRole('grid', { name: 'July 2026' }),
    ).toBeDefined();
    expect(getSelected()).toEqual(['Saturday, July 4, 2026']);
  });

  it('picks a day', async () => {
    const { value, picked } = await mountCalendar();

    await userEvent.click(getDay('Thursday, March 12, 2026'));

    expect(value()).toBe('2026-03-12');
    expect(picked).toHaveBeenCalledExactlyOnceWith('2026-03-12');
  });

  it('walks into the next month with the keyboard', async () => {
    const { value } = await mountCalendar();
    getDay('Monday, March 30, 2026').focus();
    await userEvent.click(getDay('Monday, March 30, 2026'));

    await userEvent.keyboard('{ArrowDown}');
    await expect.poll(getFocused).toBe('Monday, April 6, 2026');
    await userEvent.keyboard('{End}');
    await expect.poll(getFocused).toBe('Sunday, April 12, 2026');
    await userEvent.keyboard('{Enter}');

    expect(value()).toBe('2026-04-12');
  });

  it('refuses days that are taken', async () => {
    const { value } = await mountCalendar();

    await userEvent.click(getDay('Friday, March 13, 2026'));
    await userEvent.click(getDay('Saturday, March 14, 2026'));

    expect(value()).toBe('2026-03-14');
  });

  it('does not go to months outside the limits', async () => {
    await mountCalendar();

    const previous = screen.getByRole<HTMLButtonElement>('button', {
      name: 'Previous',
    });

    expect(previous.disabled).toBe(true);
    expect(getDay('Sunday, March 1, 2026').ariaDisabled).toBe('true');
  });
});

const getDay = (name: string) => screen.getByRole('button', { name });
const getFocused = () => document.activeElement?.getAttribute('aria-label');
const getSelected = () =>
  screen
    .getAllByRole('gridcell', { selected: true })
    .map((cell) => cell.querySelector('button')?.ariaLabel);

/** It is March 9, 2026. The past and Friday the 13th can't be picked. */
async function mountCalendar() {
  const value = signal('');
  const picked = vi.fn<(day: string) => void>();

  TestBed.createComponent(Calendar, {
    bindings: [
      twoWayBinding('value', value),
      inputBinding('today', () => '2026-03-09'),
      inputBinding('min', () => '2026-03-09'),
      inputBinding('unavailable', () => (day: string) => day === '2026-03-13'),
      inputBinding('previousLabel', () => 'Previous'),
      inputBinding('nextLabel', () => 'Next'),
      outputBinding('picked', picked),
    ],
  });
  await screen.findByRole('grid', { name: 'March 2026' });

  return { value, picked };
}
