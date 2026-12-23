import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { MarketRepository } from '@marketplace/entities/market/data-access';
import {
  MarketRepositoryFake,
  marketMother,
} from '@marketplace/entities/market/testing';
import { ReleasesStore } from '@marketplace/platform/releases/data-access';
import { provideReleasesFakes } from './provide-releases-fakes';

describe(provideReleasesFakes, () => {
  it('starts with a few markets', async () => {
    TestBed.configureTestingModule({
      providers: [provideReleasesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ReleasesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideReleasesFakes({
          markets: [marketMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(MarketRepositoryFake).getMarkets()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideReleasesFakes()] });
    TestBed.inject(MarketRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MarketRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
