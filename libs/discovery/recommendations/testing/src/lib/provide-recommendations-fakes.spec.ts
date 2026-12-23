import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { RecommendationsStore } from '@marketplace/discovery/recommendations/data-access';
import { ListingRepository } from '@marketplace/entities/listing/data-access';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { provideRecommendationsFakes } from './provide-recommendations-fakes';

describe(provideRecommendationsFakes, () => {
  it('starts with a few listings', async () => {
    TestBed.configureTestingModule({
      providers: [provideRecommendationsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(RecommendationsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRecommendationsFakes({
          listings: [listingMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ListingRepositoryFake).getListings()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideRecommendationsFakes()],
    });
    TestBed.inject(ListingRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ListingRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
