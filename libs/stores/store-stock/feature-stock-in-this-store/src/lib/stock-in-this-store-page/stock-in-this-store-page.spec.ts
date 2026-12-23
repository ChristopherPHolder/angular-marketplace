import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { stockItemTitle } from '@marketplace/entities/stock-item/model';
import {
  StockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import {
  StoreStockSeed,
  provideStoreStockFakes,
} from '@marketplace/stores/store-stock/testing';
import { StockInThisStorePage } from '../stock-in-this-store-page/stock-in-this-store-page';

describe(StockInThisStorePage, () => {
  it('shows what there is', async () => {
    const stockItems = stockItemMother.list(3, {});
    await openPage({ stockItems });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Stock in this store',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(stockItemTitle(stockItems[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ stockItems: stockItemMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const stockItems = stockItemMother.list(1, {});
    await openPage({ stockItems }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(StockItemRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(stockItemTitle(stockItems[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('removes what was chosen, after asking', async () => {
    await openPage({ stockItems: stockItemMother.list(2, {}) });

    await userEvent.click((await screen.findAllByRole('checkbox'))[1]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Really remove them' }),
    );

    await expect
      .poll(
        () => TestBed.inject(StockItemRepositoryFake).getStockItems().length,
      )
      .toBe(1);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = stockItemMother.list(2);
    await openPage(
      {
        stockItems: [
          { ...first, status: 'available' },
          { ...second, status: 'checking' },
        ],
      },
      '?status=checking',
    );

    expect(
      (await screen.findAllByText(stockItemTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(stockItemTitle(first))).toEqual([]);
  });

  async function openPage(seed: StoreStockSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideStoreStockFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: StockInThisStorePage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(StockItemRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
