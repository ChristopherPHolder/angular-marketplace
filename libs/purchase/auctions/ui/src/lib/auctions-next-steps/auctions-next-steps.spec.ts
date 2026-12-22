import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { BidStatus } from '@marketplace/entities/bid/model';
import { AuctionsNextSteps } from '../auctions-next-steps/auctions-next-steps';

describe(AuctionsNextSteps, () => {
  it('offers only what is possible now', async () => {
    const chosen = mountAuctionsNextSteps(['withdrawn']);

    await userEvent.click(await screen.findByRole('button'));
    await userEvent.click(
      await screen.findByRole('button', { name: 'Yes, go on' }),
    );

    expect(chosen).toHaveBeenCalledExactlyOnceWith('withdrawn');
  });

  it('asks before something people may regret', async () => {
    const chosen = mountAuctionsNextSteps(['withdrawn']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Withdraw' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'No, leave it' }),
    );

    expect(chosen).not.toHaveBeenCalled();
  });

  function mountAuctionsNextSteps(statuses: readonly BidStatus[]) {
    const chosen = vi.fn<(status: BidStatus) => void>();
    TestBed.createComponent(AuctionsNextSteps, {
      bindings: [
        inputBinding('statuses', () => statuses),
        outputBinding('chosen', chosen),
      ],
    });
    return chosen;
  }
});
