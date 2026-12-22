import { readTicket } from './read-ticket';
import { ticketWords, selectTickets } from './select-tickets';
import type { Ticket } from './ticket';

const ticket: Ticket = {
  id: 'demo:1',
  status: 'reserved',
  number: 'T-20001',
  code: '7KQ2M9XW',
  eventId: 'demo:1',
  eventName: 'Somebody',
  placeId: 'A/1/1',
  placeName: 'Stalls, row 1, seat 1',
  zoneName: 'Front',
  channel: 'online',
  price: { amount: 20, currency: 'EUR' },
  bookedAt: '2026-03-09T12:00:00Z',
  needsProof: false,
};

describe(readTicket, () => {
  it('reads what we send, and nothing else', () => {
    expect(readTicket({ ...ticket, surprise: true })).toEqual(ticket);
  });

  it('refuses it without number', () => {
    expect(readTicket({ ...ticket, number: undefined })).toBeUndefined();
    expect(readTicket({ ...ticket, status: 'made-up' })).toBeUndefined();
    expect(readTicket('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readTicket({ ...ticket, holderName: Symbol() })).toEqual(ticket);
  });
});

describe(selectTickets, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...ticket, id: `demo:${id}` }));
    const all = [ticket, ...others];

    expect(ticketWords(ticket)).toContain('T-20001');
    expect(
      selectTickets(all, { text: 't-20001', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectTickets(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectTickets(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
