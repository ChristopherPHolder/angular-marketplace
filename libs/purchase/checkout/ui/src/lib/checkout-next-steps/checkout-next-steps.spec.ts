import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { OrderStatus } from '@marketplace/entities/order/model';
import { CheckoutNextSteps } from '../checkout-next-steps/checkout-next-steps';

describe(CheckoutNextSteps, () => {
  it('offers only what is possible now', async () => {
    const chosen = mountCheckoutNextSteps(['paid']);

    await userEvent.click(await screen.findByRole('button'));
    expect(chosen).toHaveBeenCalledExactlyOnceWith('paid');
  });

  it('asks before something people may regret', async () => {
    const chosen = mountCheckoutNextSteps(['cancelled']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Cancel' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'No, leave it' }),
    );

    expect(chosen).not.toHaveBeenCalled();
  });

  function mountCheckoutNextSteps(statuses: readonly OrderStatus[]) {
    const chosen = vi.fn<(status: OrderStatus) => void>();
    TestBed.createComponent(CheckoutNextSteps, {
      bindings: [
        inputBinding('statuses', () => statuses),
        outputBinding('chosen', chosen),
      ],
    });
    return chosen;
  }
});
