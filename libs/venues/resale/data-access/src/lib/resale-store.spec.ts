import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  TicketRepositoryFake,
  provideTicketRepositoryFake,
  ticketMother,
} from '@marketplace/entities/ticket/testing';
import { provideVenueEventRepositoryFake } from '@marketplace/entities/venue-event/testing';
import { provideVenueRepositoryFake } from '@marketplace/entities/venue/testing';
import { ResaleStore } from './resale-store';

describe(ResaleStore, () => {
  it('lists again after something was removed', async () => {
    const { store, ticketFake } = createStore();
    ticketFake.setTickets(ticketMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, ticketFake } = createStore();
    ticketFake.setTickets(ticketMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('offer-my-ticket', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'venues/resale/offer-my-ticket',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideTicketRepositoryFake(),
        provideVenueEventRepositoryFake(),
        provideVenueRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ResaleStore),
      api: TestBed.inject(ApiClientFake),
      ticketFake: TestBed.inject(TicketRepositoryFake),
    };
  }
});
