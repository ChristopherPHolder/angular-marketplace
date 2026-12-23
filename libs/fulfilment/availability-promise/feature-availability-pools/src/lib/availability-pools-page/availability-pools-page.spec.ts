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
  AvailabilityPromiseSeed,
  provideAvailabilityPromiseFakes,
} from '@marketplace/fulfilment/availability-promise/testing';
import { AvailabilityPoolsPage } from '../availability-pools-page/availability-pools-page';

describe(AvailabilityPoolsPage, () => {
  it('shows what there is', async () => {
    const stockItems = stockItemMother.list(3, {});
    await openPage({ stockItems });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Availability pools',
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

  it('does the same with several at once', async () => {
    await openPage({
      stockItems: stockItemMother.list(2, { status: 'available' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Check it (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(StockItemRepositoryFake)
          .getStockItems()
          .map(({ status }) => status),
      )
      .toEqual(['checking', 'checking']);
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

  async function openPage(
    seed: AvailabilityPromiseSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideAvailabilityPromiseFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: AvailabilityPoolsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(StockItemRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
