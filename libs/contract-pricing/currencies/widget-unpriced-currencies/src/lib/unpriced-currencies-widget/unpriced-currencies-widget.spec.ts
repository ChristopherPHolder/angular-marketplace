import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  CurrenciesSeed,
  provideCurrenciesFakes,
} from '@marketplace/contract-pricing/currencies/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PriceListRepositoryFake,
  priceListMother,
} from '@marketplace/entities/price-list/testing';
import { UnpricedCurrenciesWidget } from '../unpriced-currencies-widget/unpriced-currencies-widget';

describe(UnpricedCurrenciesWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountUnpricedCurrencies({
      seed: { priceLists: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every list is priced');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnpricedCurrencies({ seed: { priceLists: [] } });

    const words = await screen.findByText('Every list is priced');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnpricedCurrencies({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUnpricedCurrencies();

    expect(
      (await screen.findAllByText(priceListMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountUnpricedCurrencies({
    seed = { priceLists: priceListMother.list(4, { status: 'draft' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CurrenciesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCurrenciesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PriceListRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnpricedCurrenciesWidget);
    return repository;
  }
});
