import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  TicketRepositoryFake,
  ticketMother,
} from '@marketplace/entities/ticket/testing';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import { venueEventMother } from '@marketplace/entities/venue-event/testing';
import { venueMother } from '@marketplace/entities/venue/testing';
import { provideVenuesFakes } from '@marketplace/venues/halls/testing';
import { EventsStore } from './events-store';

/** The server refuses to give more. */
const MOST_AT_ONCE = 100;

describe(EventsStore, () => {
  it('finds what could be in the way around a day', async () => {
    const { store, settle } = createStore([
      createEvent('demo:1', '2026-05-06'),
      createEvent('demo:2', '2026-05-11'),
      { ...createEvent('demo:3', '2026-05-08'), venueId: 'demo:2' },
    ]);
    const others = TestBed.runInInjectionContext(() =>
      store.around(() => ({ venueId: 'demo:1', day: '2026-05-08' })),
    );

    await settle();

    expect(others.value()?.items.map(({ id }) => id)).toEqual(['demo:1']);
  });

  it('loads open lists again after a change', async () => {
    const { store, settle } = createStore([
      createEvent('demo:1', '2026-05-08'),
    ]);
    const list = TestBed.runInInjectionContext(() => store.list());
    await settle();

    await store.change('demo:1', { title: 'Paper Lanterns' });
    await settle();

    expect(list.value()?.items[0].title).toBe('Paper Lanterns');
  });

  it('offers only halls that are open', async () => {
    const { store, settle } = createStore([]);
    const halls = TestBed.runInInjectionContext(() => store.openHalls());

    await settle();

    expect(halls.value()?.items.map(({ name }) => name)).toEqual([
      'Kiln Stage',
    ]);
  });

  it('has every ticket of a full house, without asking for too many at once', async () => {
    const { store, settle } = createStore([]);
    const repository = TestBed.inject(TicketRepositoryFake);
    repository.setTickets(ticketMother.list(250, { eventId: 'demo:1' }));
    const asked = vi.spyOn(repository, 'list');

    const tickets = TestBed.runInInjectionContext(() =>
      store.ticketsOf(() => 'demo:1'),
    );
    await settle();

    expect(tickets.value()).toHaveLength(250);
    expect(
      asked.mock.calls.every(
        ([request]) => (request?.pageSize ?? 0) <= MOST_AT_ONCE,
      ),
    ).toBe(true);
  });

  function createEvent(id: string, day: string): VenueEvent {
    return venueEventMother.build({
      id,
      venueId: 'demo:1',
      startsAt: `${day}T20:00:00.000Z`,
    });
  }

  function createStore(events: readonly VenueEvent[]) {
    TestBed.configureTestingModule({
      providers: [
        provideVenuesFakes({
          events,
          venues: [
            venueMother.build({ name: 'Kiln Stage', status: 'open' }),
            venueMother.build({ id: 'demo:2', status: 'closed' }),
          ],
        }),
      ],
    });
    return {
      store: TestBed.inject(EventsStore),
      settle: () => TestBed.inject(ApplicationRef).whenStable(),
    };
  }
});
