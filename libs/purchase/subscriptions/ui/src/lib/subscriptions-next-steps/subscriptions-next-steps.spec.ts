import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { OrderStatus } from '@marketplace/entities/order/model';
import { SubscriptionsNextSteps } from '../subscriptions-next-steps/subscriptions-next-steps';

describe(SubscriptionsNextSteps, () => {
  it('offers only what is possible now', async () => {
    const chosen = mountSubscriptionsNextSteps(['cancelled']);

    await userEvent.click(await screen.findByRole('button'));
    await userEvent.click(
      await screen.findByRole('button', { name: 'Yes, go on' }),
    );

    expect(chosen).toHaveBeenCalledExactlyOnceWith('cancelled');
  });

  it('asks before something people may regret', async () => {
    const chosen = mountSubscriptionsNextSteps(['cancelled']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Cancel' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'No, leave it' }),
    );

    expect(chosen).not.toHaveBeenCalled();
  });

  function mountSubscriptionsNextSteps(statuses: readonly OrderStatus[]) {
    const chosen = vi.fn<(status: OrderStatus) => void>();
    TestBed.createComponent(SubscriptionsNextSteps, {
      bindings: [
        inputBinding('statuses', () => statuses),
        outputBinding('chosen', chosen),
      ],
    });
    return chosen;
  }
});
