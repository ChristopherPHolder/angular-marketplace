import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  CostInputsSeed,
  provideCostInputsFakes,
} from '@marketplace/contract-pricing/cost-inputs/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SupplierPriceRepositoryFake,
  supplierPriceMother,
} from '@marketplace/entities/supplier-price/testing';
import { LargestIncreasesWidget } from '../largest-increases-widget/largest-increases-widget';

describe(LargestIncreasesWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountLargestIncreases({
      seed: { supplierPrices: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No new price was offered');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLargestIncreases({ seed: { supplierPrices: [] } });

    const words = await screen.findByText('No new price was offered');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLargestIncreases({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLargestIncreases();

    expect(
      (
        await screen.findAllByText(supplierPriceMother.list(1)[0].itemName, {
          exact: false,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountLargestIncreases({
    seed = {
      supplierPrices: supplierPriceMother.list(4, {
        status: 'offered',
        updatedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CostInputsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCostInputsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SupplierPriceRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LargestIncreasesWidget);
    return repository;
  }
});
