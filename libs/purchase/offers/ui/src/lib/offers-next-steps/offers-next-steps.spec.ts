import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { OfferStatus } from '@marketplace/entities/offer/model';
import { OffersNextSteps } from '../offers-next-steps/offers-next-steps';

describe(OffersNextSteps, () => {
  it('offers only what is possible now', async () => {
    const chosen = mountOffersNextSteps(['countered']);

    await userEvent.click(await screen.findByRole('button'));
    expect(chosen).toHaveBeenCalledExactlyOnceWith('countered');
  });

  it('asks before something people may regret', async () => {
    const chosen = mountOffersNextSteps(['declined']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Decline' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'No, leave it' }),
    );

    expect(chosen).not.toHaveBeenCalled();
  });

  function mountOffersNextSteps(statuses: readonly OfferStatus[]) {
    const chosen = vi.fn<(status: OfferStatus) => void>();
    TestBed.createComponent(OffersNextSteps, {
      bindings: [
        inputBinding('statuses', () => statuses),
        outputBinding('chosen', chosen),
      ],
    });
    return chosen;
  }
});
