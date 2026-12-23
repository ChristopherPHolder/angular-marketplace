import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  MetricRepositoryFake,
  metricMother,
} from '@marketplace/entities/metric/testing';
import {
  SellerTiersSeed,
  provideSellerTiersFakes,
} from '@marketplace/seller-relations/seller-tiers/testing';
import { PromotedSellersWidget } from '../promoted-sellers-widget/promoted-sellers-widget';

describe(PromotedSellersWidget, () => {
  it('shows no more than the market wants', async () => {
    mountPromotedSellers({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(metricMother.list(4).map((one) => one.label))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountPromotedSellers({ label: 'In a tab' });

    await screen.findAllByText(metricMother.list(1)[0].label);
    expect(screen.queryByRole('heading', { name: 'Promotions' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountPromotedSellers({
      seed: { metrics: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No figure yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPromotedSellers({ seed: { metrics: [] } });

    const words = await screen.findByText('No figure yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPromotedSellers({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPromotedSellers();

    expect(
      (await screen.findAllByText(metricMother.list(1)[0].label)).length,
    ).toBeGreaterThan(0);
  });

  function mountPromotedSellers({
    seed = { metrics: metricMother.list(4) },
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
    const repository = TestBed.inject(MetricRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PromotedSellersWidget);
    return repository;
  }
});
