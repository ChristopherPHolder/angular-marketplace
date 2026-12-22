import { TestBed } from '@angular/core/testing';
import { ListingRepository } from '@marketplace/entities/listing/data-access';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { provideDetailsFakes } from './provide-details-fakes';

describe(provideDetailsFakes, () => {
  it('starts with a few listings', async () => {
    TestBed.configureTestingModule({ providers: [provideDetailsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(DetailsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideDetailsFakes({
          listings: [listingMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ListingRepositoryFake).getListings()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideDetailsFakes()] });
    TestBed.inject(ListingRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ListingRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
