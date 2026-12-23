import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  CustomerPricesSeed,
  provideCustomerPricesFakes,
} from '@marketplace/contract-pricing/customer-prices/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PriceListRepositoryFake,
  priceListMother,
} from '@marketplace/entities/price-list/testing';
import { PricesExpiringWidget } from '../prices-expiring-widget/prices-expiring-widget';

describe(PricesExpiringWidget, () => {
  it('shows no more than the market wants', async () => {
    mountPricesExpiring({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(priceListMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountPricesExpiring({ label: 'In a tab' });

    await screen.findAllByText(priceListMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Prices that run out' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountPricesExpiring({
      seed: { priceLists: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No agreed price runs out');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPricesExpiring({ seed: { priceLists: [] } });

    const words = await screen.findByText('No agreed price runs out');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPricesExpiring({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPricesExpiring();

    expect(
      (await screen.findAllByText(priceListMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountPricesExpiring({
    seed = {
      priceLists: priceListMother.list(4, {
        status: 'active',
        validUntil: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CustomerPricesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCustomerPricesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PriceListRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PricesExpiringWidget);
    return repository;
  }
});
