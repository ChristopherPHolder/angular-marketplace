import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormField, disabled, form } from '@angular/forms/signals';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Switch } from './switch';

describe(Switch, () => {
  it('turns on when someone clicks its text', async () => {
    const { settings } = mountSwitch();

    await userEvent.click(await screen.findByText('Price alerts'));

    expect(settings().alerts).toBe(true);
    expect(getSwitch('Price alerts').checked).toBe(true);
  });

  it('works with the keyboard', async () => {
    const { settings } = mountSwitch();
    await screen.findByText('Price alerts');

    await userEvent.tab();
    await userEvent.keyboard(' ');

    expect(settings().alerts).toBe(true);
  });

  it('follows the form', async () => {
    const { settings } = mountSwitch();

    settings.set({ alerts: true, messages: true });

    await expect.poll(() => getSwitch('Price alerts').checked).toBe(true);
    expect(getSwitch('Messages').disabled).toBe(true);
  });
});

@Component({
  imports: [Switch, FormField],
  template: `
    <ds-switch [formField]="form.alerts">Price alerts</ds-switch>
    <ds-switch [formField]="form.messages" label="Messages" />
  `,
})
class SwitchHost {
  readonly settings = signal({ alerts: false, messages: false });
  protected readonly form = form(this.settings, (path) => {
    disabled(path.messages);
  });
}

function mountSwitch() {
  return TestBed.createComponent(SwitchHost).componentInstance;
}

function getSwitch(name: string) {
  return screen.getByRole<HTMLInputElement>('switch', { name });
}
