import { TestBed } from '@angular/core/testing';
import { PriceChangesStore } from '@marketplace/contract-pricing/price-changes/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PriceListRepository } from '@marketplace/entities/price-list/data-access';
import {
  PriceListRepositoryFake,
  priceListMother,
} from '@marketplace/entities/price-list/testing';
import { providePriceChangesFakes } from './provide-price-changes-fakes';

describe(providePriceChangesFakes, () => {
  it('starts with a few price lists', async () => {
    TestBed.configureTestingModule({
      providers: [providePriceChangesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(PriceChangesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        providePriceChangesFakes({
          priceLists: [priceListMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(PriceListRepositoryFake).getPriceLists(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [providePriceChangesFakes()] });
    TestBed.inject(PriceListRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PriceListRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
