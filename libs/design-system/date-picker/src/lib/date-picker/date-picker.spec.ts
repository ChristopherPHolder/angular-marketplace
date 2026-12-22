import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { disabled, form, FormField } from '@angular/forms/signals';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { DatePicker } from './date-picker';

describe(DatePicker, () => {
  it('takes a typed date', async () => {
    const { model, getField } = await mountDatePicker();

    fireEvent.input(getField(), { target: { value: '2026-03-12' } });

    expect(model().day).toBe('2026-03-12');
  });

  it('picks from the calendar and brings focus back', async () => {
    const { model, openCalendar, getField, getButton } =
      await mountDatePicker();

    await openCalendar();
    await userEvent.click(
      screen.getByRole('button', { name: 'Thursday, March 12, 2026' }),
    );

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(model().day).toBe('2026-03-12');
    expect(getField().value).toBe('2026-03-12');
    expect(document.activeElement).toBe(getButton());
  });

  it('starts at the chosen day and closes with Escape', async () => {
    const { openCalendar, getButton } = await mountDatePicker();

    await openCalendar();
    expect(document.activeElement?.ariaLabel).toBe('Monday, March 9, 2026');
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(getButton());
  });

  it('closes when something else is pressed', async () => {
    const { fields, openCalendar } = await mountDatePicker();
    await openCalendar();
    expect(fields.day().touched()).toBe(false);

    await userEvent.click(document.body);

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(fields.day().touched()).toBe(true);
  });

  it('follows a form that is disabled', async () => {
    const { locked, getField, getButton } = await mountDatePicker();

    locked.set(true);

    await expect.poll(() => getField().disabled).toBe(true);
    expect(getButton().disabled).toBe(true);
  });
});

async function mountDatePicker() {
  const model = signal({ day: '2026-03-09' });
  const locked = signal(false);
  const fields = TestBed.runInInjectionContext(() =>
    form(model, (path) => disabled(path.day, () => locked())),
  );

  @Component({
    imports: [DatePicker, FormField],
    template: `<ds-date-picker
      label="Pick-up"
      openLabel="Open calendar"
      previousLabel="Previous"
      nextLabel="Next"
      [formField]="fields.day"
    />`,
  })
  class Host {
    protected readonly fields = fields;
  }

  TestBed.createComponent(Host);
  const getField = () => screen.getByLabelText<HTMLInputElement>('Pick-up');
  const getButton = () =>
    screen.getByRole<HTMLButtonElement>('button', { name: 'Open calendar' });
  await expect.poll(() => getField().value).toBe('2026-03-09');

  return {
    model,
    fields,
    locked,
    getField,
    getButton,
    openCalendar: async () => {
      await userEvent.click(getButton());
      await screen.findByRole('dialog');
      await expect.poll(() => document.activeElement).not.toBe(getButton());
    },
  };
}
