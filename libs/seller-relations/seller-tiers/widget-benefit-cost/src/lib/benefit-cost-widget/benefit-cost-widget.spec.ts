import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PlanRepositoryFake,
  planMother,
} from '@marketplace/entities/plan/testing';
import {
  SellerTiersSeed,
  provideSellerTiersFakes,
} from '@marketplace/seller-relations/seller-tiers/testing';
import { BenefitCostWidget } from '../benefit-cost-widget/benefit-cost-widget';

describe(BenefitCostWidget, () => {
  it('names the groups and what they come to', async () => {
    mountBenefitCost();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountBenefitCost({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountBenefitCost({ seed: { plans: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('There are no tiers');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBenefitCost({ seed: { plans: [] } });

    const words = await screen.findByText('There are no tiers');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBenefitCost({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountBenefitCost({
    seed = { plans: planMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SellerTiersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSellerTiersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PlanRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BenefitCostWidget);
    return repository;
  }
});
