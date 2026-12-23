import type { Ticket } from './ticket';
import {
  admissionOf,
  canTicketBecome,
  isTicketOpen,
  nextTicketStatuses,
  resaleProblem,
} from './ticket-rules';

const ticket: Ticket = {
  id: 'demo:1',
  status: 'reserved',
  number: 'T-20001',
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
const create = (changes: Partial<Ticket> = {}): Ticket => ({
  ...ticket,
  ...changes,
});

describe('the rules of a ticket', () => {
  it('goes from reserved only where it may', () => {
    const one = create({ status: 'reserved' });

    expect(nextTicketStatuses(one)).toEqual(['valid', 'cancelled']);
    expect(canTicketBecome(one, 'valid')).toBe(true);
    expect(canTicketBecome(one, 'offered')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isTicketOpen(create({ status: 'reserved' }))).toBe(true);
    expect(isTicketOpen(create({ status: 'cancelled' }))).toBe(false);
  });

  it('keeps the price of a resale within the limit', () => {
    const ticket = create({ price: { amount: 40, currency: 'EUR' } });

    expect(
      resaleProblem(ticket, { amount: 44, currency: 'EUR' }, 110),
    ).toBeUndefined();
    expect(resaleProblem(ticket, { amount: 44.01, currency: 'EUR' }, 110)).toBe(
      'That is more than the organizer allows',
    );
    expect(resaleProblem(ticket, { amount: 10, currency: 'CHF' }, 110)).toBe(
      'Ask for it in the currency it was bought in',
    );
  });

  it.each([
    ['valid', false, 'welcome'],
    ['outside', false, 'welcome'],
    ['inside', false, 'already-inside'],
    ['inside', true, 'goodbye'],
    ['valid', true, 'not-inside'],
    ['offered', false, 'for-resale'],
    ['reserved', false, 'not-paid'],
    ['cancelled', false, 'cancelled'],
  ] as const)(
    'says to a ticket that is %s (leaving: %s): %s',
    (status, leaves, result) => {
      expect(
        admissionOf(create({ status, eventId: 'demo:5' }), {
          eventId: 'demo:5',
          leaves,
        }),
      ).toBe(result);
    },
  );

  it('knows the evening a ticket is for', () => {
    expect(
      admissionOf(create({ status: 'valid', eventId: 'demo:4' }), {
        eventId: 'demo:5',
      }),
    ).toBe('other-event');
    expect(admissionOf(undefined, { eventId: 'demo:5' })).toBe('unknown');
  });
});
