import { TestBed } from '@angular/core/testing';
import {
  VenueEventRepositoryFake,
  venueEventMother,
} from '@marketplace/entities/venue-event/testing';
import { provideVenuesFakes } from '@marketplace/venues/halls/testing';
import { HoldsStore } from './holds-store';

describe(HoldsStore, () => {
  it('keeps what somebody else held in the meantime', async () => {
    const event = venueEventMother.build({ id: 'demo:1', holds: [] });
    TestBed.configureTestingModule({
      providers: [provideVenuesFakes({ events: [event] })],
    });
    const events = TestBed.inject(VenueEventRepositoryFake);
    const store = TestBed.inject(HoldsStore);
    await events.change('demo:1', { holds: [createHold('Press')] });

    await store.change('demo:1', (holds) => [...holds, createHold('Band')]);

    const [{ holds = [] }] = events.getVenueEvents();
    expect(holds.map(({ name }) => name)).toEqual(['Press', 'Band']);
  });

  const createHold = (name: string) =>
    ({ id: name, name, reason: 'press', places: ['A'] }) as const;
});
