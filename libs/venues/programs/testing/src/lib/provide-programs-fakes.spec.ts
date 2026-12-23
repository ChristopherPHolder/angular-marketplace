import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { VenueEventRepository } from '@marketplace/entities/venue-event/data-access';
import {
  VenueEventRepositoryFake,
  venueEventMother,
} from '@marketplace/entities/venue-event/testing';
import { ProgramsStore } from '@marketplace/venues/programs/data-access';
import { provideProgramsFakes } from './provide-programs-fakes';

describe(provideProgramsFakes, () => {
  it('starts with a few events', async () => {
    TestBed.configureTestingModule({
      providers: [provideProgramsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ProgramsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideProgramsFakes({
          venueEvents: [venueEventMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(VenueEventRepositoryFake).getVenueEvents(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideProgramsFakes()] });
    TestBed.inject(VenueEventRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(VenueEventRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
