import { TestBed } from '@angular/core/testing';
import { Ticket } from '@marketplace/entities/ticket/model';
import {
  PlaceHoldsFake,
  TicketRepositoryFake,
  ticketMother,
} from '@marketplace/entities/ticket/testing';
import { provideVenuesFakes } from '@marketplace/venues/halls/testing';
import { DeskStore } from './desk-store';

const WISH = { eventId: 'demo:1', places: ['A/1/1', 'A/1/2'], reduced: [] };

describe(DeskStore, () => {
  it('writes this desk and how it was paid on every ticket', async () => {
    const { store } = openDesk();
    store.desk.set(' Side entrance ');

    const counter = await store.keep(WISH);
    const sold = 'gone' in counter ? [] : await store.sell(counter, 'cash');

    expect(sold).toHaveLength(2);
    expect(sold[0]).toMatchObject({
      channel: 'door',
      desk: 'Side entrance',
      paidWith: 'cash',
    });
  });

  it('keeps nothing when somebody was faster, and says with what', async () => {
    const { store, holds } = openDesk();
    holds.take('A/1/2');

    expect(await store.keep(WISH)).toEqual({ gone: ['A/1/2'] });
    expect(holds.isHeld('A/1/1')).toBe(false);
  });

  it('gives a place to everybody again when a ticket comes back', async () => {
    const { store, tickets } = openDesk([
      ticketMother.build({ id: 'demo:1', status: 'valid' }),
    ]);

    await store.takeBack({ id: 'demo:1' });

    expect(tickets.getTickets()[0].status).toBe('cancelled');
  });

  it('takes nothing back from somebody who is inside', async () => {
    const { store } = openDesk([
      ticketMother.build({ id: 'demo:1', status: 'inside' }),
    ]);

    await expect(store.takeBack({ id: 'demo:1' })).rejects.toMatchObject({
      status: 409,
    });
  });

  function openDesk(tickets: readonly Ticket[] = []) {
    TestBed.configureTestingModule({
      providers: [provideVenuesFakes({ tickets })],
    });
    return {
      store: TestBed.inject(DeskStore),
      holds: TestBed.inject(PlaceHoldsFake),
      tickets: TestBed.inject(TicketRepositoryFake),
    };
  }
});
