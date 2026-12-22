import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PaymentStatus } from '@marketplace/entities/payment/model';
import { EscrowNextSteps } from '../escrow-next-steps/escrow-next-steps';

describe(EscrowNextSteps, () => {
  it('offers only what is possible now', async () => {
    const chosen = mountEscrowNextSteps(['disputed']);

    await userEvent.click(await screen.findByRole('button'));
    expect(chosen).toHaveBeenCalledExactlyOnceWith('disputed');
  });

  it('asks before something people may regret', async () => {
    const chosen = mountEscrowNextSteps(['refunded']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Pay it back' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'No, leave it' }),
    );

    expect(chosen).not.toHaveBeenCalled();
  });

  function mountEscrowNextSteps(statuses: readonly PaymentStatus[]) {
    const chosen = vi.fn<(status: PaymentStatus) => void>();
    TestBed.createComponent(EscrowNextSteps, {
      bindings: [
        inputBinding('statuses', () => statuses),
        outputBinding('chosen', chosen),
      ],
    });
    return chosen;
  }
});
