import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Step } from '../step/step';
import { Stepper } from './stepper';

describe(Stepper, () => {
  it('shows only the current step', async () => {
    const { current } = mountStepper();
    current.set(1);

    await expect.poll(getOpenStep).toBe('Delivery');
  });

  it('keeps the steps after an unfinished one closed', async () => {
    mountStepper();

    expect(
      await screen.findByRole('button', { name: 'Delivery' }),
    ).toHaveProperty('disabled', true);
  });

  it('goes back to a completed step', async () => {
    const { current } = mountStepper();
    current.set(2);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Address Completed' }),
    );

    expect(current()).toBe(0);
    await expect.poll(getOpenStep).toBe('Address');
  });

  it('opens any step when the order does not matter', async () => {
    const { current, linear } = mountStepper();
    linear.set(false);

    await expect
      .poll(() => screen.getByRole('button', { name: 'Payment' }))
      .toHaveProperty('disabled', false);
    await userEvent.click(screen.getByRole('button', { name: 'Payment' }));

    expect(current()).toBe(2);
  });

  it('moves the focus along when the pressed button disappears', async () => {
    mountStepper();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await expect
      .poll(() => document.activeElement?.getAttribute('aria-label'))
      .toBe('Delivery');
  });
});

@Component({
  imports: [Stepper, Step],
  template: `
    <ds-stepper
      #stepper
      label="Checkout"
      completedLabel="Completed"
      [linear]="linear()"
      [(current)]="current"
    >
      <ds-step label="Address">
        <button (click)="stepper.next()">Continue</button>
      </ds-step>
      <ds-step label="Delivery">Tomorrow</ds-step>
      <ds-step label="Payment">Card</ds-step>
    </ds-stepper>
  `,
})
class StepperHost {
  readonly current = signal(0);
  readonly linear = signal(true);
}

function mountStepper() {
  return TestBed.createComponent(StepperHost).componentInstance;
}

function getOpenStep() {
  return screen.getByRole('group').getAttribute('aria-label');
}
