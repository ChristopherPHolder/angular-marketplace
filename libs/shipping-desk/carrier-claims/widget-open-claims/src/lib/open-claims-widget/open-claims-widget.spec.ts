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
import { OpenClaimsWidget } from '../open-claims-widget/open-claims-widget';

describe(OpenClaimsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOpenClaims({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(claimMother.list(4).map((one) => one.subject))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountOpenClaims({ label: 'In a tab' });

    await screen.findAllByText(claimMother.list(1)[0].subject);
    expect(screen.queryByRole('heading', { name: 'Open claims' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOpenClaims({ seed: { claims: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No claims are open');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOpenClaims({ seed: { claims: [] } });

    const words = await screen.findByText('No claims are open');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOpenClaims({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOpenClaims();

    expect(
      (await screen.findAllByText(claimMother.list(1)[0].subject)).length,
    ).toBeGreaterThan(0);
  });

  function mountOpenClaims({
    seed = {
      claims: claimMother.list(4, {
        status: 'open',
        openedAt: '2026-03-02T10:00:00Z',
      }),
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
    TestBed.createComponent(OpenClaimsWidget);
    return repository;
  }
});
