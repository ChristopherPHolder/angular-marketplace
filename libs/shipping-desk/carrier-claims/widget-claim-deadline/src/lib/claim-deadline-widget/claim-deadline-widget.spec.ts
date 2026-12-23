import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import {
  CarrierClaimsSeed,
  provideCarrierClaimsFakes,
} from '@marketplace/shipping-desk/carrier-claims/testing';
import { ClaimDeadlineWidget } from '../claim-deadline-widget/claim-deadline-widget';

describe(ClaimDeadlineWidget, () => {
  it('counts down to the next one', async () => {
    mountClaimDeadline();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountClaimDeadline({ seed: { claims: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No deadline runs')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountClaimDeadline({
      seed: { claims: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No deadline runs');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountClaimDeadline({ seed: { claims: [] } });

    const words = await screen.findByText('No deadline runs');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountClaimDeadline({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountClaimDeadline({
    seed = {
      claims: [
        claimMother.build({
          id: 'demo:1',
          status: 'open',
          answerBy: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CarrierClaimsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCarrierClaimsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ClaimRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ClaimDeadlineWidget);
    return repository;
  }
});
