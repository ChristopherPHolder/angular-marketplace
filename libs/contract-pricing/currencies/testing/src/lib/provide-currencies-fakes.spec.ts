import { TestBed } from '@angular/core/testing';
import { CurrenciesStore } from '@marketplace/contract-pricing/currencies/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PriceListRepository } from '@marketplace/entities/price-list/data-access';
import {
  PriceListRepositoryFake,
  priceListMother,
} from '@marketplace/entities/price-list/testing';
import { provideCurrenciesFakes } from './provide-currencies-fakes';

describe(provideCurrenciesFakes, () => {
  it('starts with a few price lists', async () => {
    TestBed.configureTestingModule({
      providers: [provideCurrenciesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CurrenciesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCurrenciesFakes({
          priceLists: [priceListMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(PriceListRepositoryFake).getPriceLists(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideCurrenciesFakes()] });
    TestBed.inject(PriceListRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PriceListRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
