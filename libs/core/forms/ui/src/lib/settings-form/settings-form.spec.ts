import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { SettingsForm } from './settings-form';

const FORM: FormSchema = {
  fields: [{ name: 'days', label: 'Days', type: 'number', required: true }],
};

describe(SettingsForm, () => {
  it('saves, and says that it counts', async () => {
    const saved: FormValues[] = [];
    const notifications = mountSettings(async (values) => saved.push(values));

    await changeDays('21');

    await expect.poll(() => saved).toEqual([{ days: 21 }]);
    expect(notifications.open()).toMatchObject([{ tone: 'success' }]);
  });

  it('keeps the answers when saving failed', async () => {
    const notifications = mountSettings(() =>
      Promise.reject(new Error('Out of order')),
    );

    await changeDays('21');

    await expect(screen.findByText(/didn’t work/)).resolves.toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getByRole<HTMLInputElement>('spinbutton').value).toBe('21');
    expect(notifications.open()).toEqual([]);
  });

  async function changeDays(days: string): Promise<void> {
    const field = await screen.findByRole('spinbutton', { name: /Days/ });
    await userEvent.clear(field);
    await userEvent.type(field, days);
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
  }

  function mountSettings(save: (values: FormValues) => Promise<unknown>) {
    TestBed.createComponent(SettingsForm, {
      bindings: [
        inputBinding('schema', () => FORM),
        inputBinding('value', () => START),
        inputBinding('save', () => save),
      ],
    });
    return TestBed.inject(Notifications);
  }
});

const START = { days: 14 };
