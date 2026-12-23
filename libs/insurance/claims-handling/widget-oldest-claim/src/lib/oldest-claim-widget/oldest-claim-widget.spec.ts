import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { claimTitle } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import {
  ClaimsHandlingSeed,
  provideClaimsHandlingFakes,
} from '@marketplace/insurance/claims-handling/testing';
import { OldestClaimWidget } from '../oldest-claim-widget/oldest-claim-widget';

const claim = claimMother.build({ id: 'demo:1', status: 'open' });

describe(OldestClaimWidget, () => {
  it('leads to all about it', async () => {
    mountOldestClaim();

    const link = await screen.findByRole('link', { name: 'Open the claim' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/insurance/claims-handling/cover-claim-file/demo:1');
  });

  it('disappears when there is nothing to show', async () => {
    mountOldestClaim({ seed: { claims: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No claim is waiting');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOldestClaim({ seed: { claims: [] } });

    const words = await screen.findByText('No claim is waiting');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOldestClaim({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOldestClaim();

    expect(
      (await screen.findAllByText(claimTitle(claim))).length,
    ).toBeGreaterThan(0);
  });

  function mountOldestClaim({
    seed = { claims: [claim] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ClaimsHandlingSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideClaimsHandlingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ClaimRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OldestClaimWidget);
    return repository;
  }
});
