import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  StockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import {
  StoreStockSeed,
  provideStoreStockFakes,
} from '@marketplace/stores/store-stock/testing';
import { StockInStoresWidget } from '../stock-in-stores-widget/stock-in-stores-widget';

describe(StockInStoresWidget, () => {
  it('shows no more than the market wants', async () => {
    mountStockInStores({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(stockItemMother.list(4).map((one) => one.itemName)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountStockInStores({ label: 'In a tab' });

    await screen.findAllByText(stockItemMother.list(1)[0].itemName);
    expect(screen.queryByRole('heading', { name: 'In stock' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountStockInStores({
      seed: { stockItems: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('The shelves are empty');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountStockInStores({ seed: { stockItems: [] } });

    const words = await screen.findByText('The shelves are empty');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountStockInStores({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountStockInStores();

    expect(
      (await screen.findAllByText(stockItemMother.list(1)[0].itemName)).length,
    ).toBeGreaterThan(0);
  });

  function mountStockInStores({
    seed = { stockItems: stockItemMother.list(4, { quantity: 7 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: StoreStockSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideStoreStockFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(StockItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(StockInStoresWidget);
    return repository;
  }
});
