import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { VenueEventRepository } from '@marketplace/entities/venue-event/data-access';
import {
  VenueEventRepositoryFake,
  venueEventMother,
} from '@marketplace/entities/venue-event/testing';
import { providePricePlansFakes } from './provide-price-plans-fakes';

describe(providePricePlansFakes, () => {
  it('starts with a few events', async () => {
    TestBed.configureTestingModule({
      providers: [providePricePlansFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(PricePlansStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        providePricePlansFakes({
          venueEvents: [venueEventMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(VenueEventRepositoryFake).getVenueEvents(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [providePricePlansFakes()] });
    TestBed.inject(VenueEventRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(VenueEventRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
