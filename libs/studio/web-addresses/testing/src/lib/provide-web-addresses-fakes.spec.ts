import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { MarketRepository } from '@marketplace/entities/market/data-access';
import {
  MarketRepositoryFake,
  marketMother,
} from '@marketplace/entities/market/testing';
import { WebAddressesStore } from '@marketplace/studio/web-addresses/data-access';
import { provideWebAddressesFakes } from './provide-web-addresses-fakes';

describe(provideWebAddressesFakes, () => {
  it('starts with a few markets', async () => {
    TestBed.configureTestingModule({
      providers: [provideWebAddressesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(WebAddressesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideWebAddressesFakes({
          markets: [marketMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(MarketRepositoryFake).getMarkets()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideWebAddressesFakes()] });
    TestBed.inject(MarketRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MarketRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
