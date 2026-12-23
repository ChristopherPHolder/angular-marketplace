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
  ChargebacksSeed,
  provideChargebacksFakes,
} from '@marketplace/treasury/chargebacks/testing';
import { RatioAlertWidget } from '../ratio-alert-widget/ratio-alert-widget';

describe(RatioAlertWidget, () => {
  it('adds up what counts', async () => {
    mountRatioAlert();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountRatioAlert({ seed: { claims: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('There are no claims');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRatioAlert({ seed: { claims: [] } });

    const words = await screen.findByText('There are no claims');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRatioAlert({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountRatioAlert({
    seed = { claims: claimMother.list(4, { status: 'decided' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ChargebacksSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideChargebacksFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ClaimRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RatioAlertWidget);
    return repository;
  }
});
