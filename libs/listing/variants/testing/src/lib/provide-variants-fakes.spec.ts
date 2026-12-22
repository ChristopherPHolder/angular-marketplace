import { TestBed } from '@angular/core/testing';
import { ListingRepository } from '@marketplace/entities/listing/data-access';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { VariantsStore } from '@marketplace/listing/variants/data-access';
import { provideVariantsFakes } from './provide-variants-fakes';

describe(provideVariantsFakes, () => {
  it('starts with a few listings', async () => {
    TestBed.configureTestingModule({ providers: [provideVariantsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(VariantsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideVariantsFakes({
          listings: [listingMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ListingRepositoryFake).getListings()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideVariantsFakes()] });
    TestBed.inject(ListingRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ListingRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
