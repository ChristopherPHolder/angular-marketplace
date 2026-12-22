import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { claimTitle } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import {
  ClaimsSeed,
  provideClaimsFakes,
} from '@marketplace/orders/claims/testing';
import { ClaimStatusWidget } from '../claim-status-widget/claim-status-widget';

const claim = claimMother.build({ id: 'demo:1', status: 'waiting-for-seller' });

describe(ClaimStatusWidget, () => {
  it('says how far it is', async () => {
    mountClaimStatus();

    const way = within(await screen.findByRole('list', { name: 'Progress' }));
    const now = way.getByRole('listitem', { current: 'step' });
    expect(now.textContent).toContain('Waiting for the seller');
  });

  it('says what happens next', async () => {
    mountClaimStatus();

    expect(
      await screen.findByText(
        'The seller has three days. After that, we decide.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountClaimStatus({ seed: { claims: [] } });

    const words = await screen.findByText('You have no claims. Good');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountClaimStatus({ seed: { claims: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('You have no claims. Good');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountClaimStatus({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountClaimStatus();

    expect(
      (await screen.findAllByText(claimTitle(claim))).length,
    ).toBeGreaterThan(0);
  });

  function mountClaimStatus({
    seed = { claims: [claim] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ClaimsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideClaimsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ClaimRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ClaimStatusWidget);
    return repository;
  }
});
