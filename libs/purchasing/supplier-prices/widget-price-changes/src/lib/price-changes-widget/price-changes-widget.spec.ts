import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SupplierPriceRepositoryFake,
  supplierPriceMother,
} from '@marketplace/entities/supplier-price/testing';
import {
  SupplierPricesSeed,
  provideSupplierPricesFakes,
} from '@marketplace/purchasing/supplier-prices/testing';
import { PriceChangesWidget } from '../price-changes-widget/price-changes-widget';

describe(PriceChangesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountPriceChanges({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(
        supplierPriceMother
          .list(4)
          .map((one) => `${one.itemName}, ${one.supplierName}`),
      ),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountPriceChanges({ label: 'In a tab' });

    await screen.findAllByText(
      `${supplierPriceMother.list(1)[0].itemName}, ${supplierPriceMother.list(1)[0].supplierName}`,
    );
    expect(
      screen.queryByRole('heading', { name: 'Supplier prices' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountPriceChanges({
      seed: { supplierPrices: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No prices were written down');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPriceChanges({ seed: { supplierPrices: [] } });

    const words = await screen.findByText('No prices were written down');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPriceChanges({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPriceChanges();

    expect(
      (
        await screen.findAllByText(
          `${supplierPriceMother.list(1)[0].itemName}, ${supplierPriceMother.list(1)[0].supplierName}`,
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountPriceChanges({
    seed = { supplierPrices: supplierPriceMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SupplierPricesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSupplierPricesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(SupplierPriceRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PriceChangesWidget);
    return repository;
  }
});
