import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ListingRepository } from '@marketplace/entities/listing/data-access';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { ListingQualityStore } from '@marketplace/seller-success/listing-quality/data-access';
import { provideListingQualityFakes } from './provide-listing-quality-fakes';

describe(provideListingQualityFakes, () => {
  it('starts with a few listings', async () => {
    TestBed.configureTestingModule({
      providers: [provideListingQualityFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ListingQualityStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideListingQualityFakes({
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
      providers: [provideListingQualityFakes()],
    });
    TestBed.inject(ListingRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ListingRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
