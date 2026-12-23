import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ListingRepository } from '@marketplace/entities/listing/data-access';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { GrowthAdvisorStore } from '@marketplace/seller-success/growth-advisor/data-access';
import { provideGrowthAdvisorFakes } from './provide-growth-advisor-fakes';

describe(provideGrowthAdvisorFakes, () => {
  it('starts with a few listings', async () => {
    TestBed.configureTestingModule({
      providers: [provideGrowthAdvisorFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(GrowthAdvisorStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideGrowthAdvisorFakes({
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
      providers: [provideGrowthAdvisorFakes()],
    });
    TestBed.inject(ListingRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ListingRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
