import { TestBed } from '@angular/core/testing';
import { ListingRepository } from '@marketplace/entities/listing/data-access';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { provideRepricingFakes } from './provide-repricing-fakes';

describe(provideRepricingFakes, () => {
  it('starts with a few listings', async () => {
    TestBed.configureTestingModule({ providers: [provideRepricingFakes()] });

    await expect(
      TestBed.inject(ListingRepository).list(),
    ).resolves.toMatchObject({ total: 5 });
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRepricingFakes({
          listings: [listingMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ListingRepositoryFake).getListings()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideRepricingFakes()] });
    TestBed.inject(ListingRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ListingRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
