import type { Ticket } from '@marketplace/entities/ticket/model';
import type { DemoStart } from '@marketplace/sources/demo/connection';
import { Chance } from '@marketplace/sources/made-up/world';
import { normalizeCode } from '@marketplace/toolkit/ids';

/** Without the names that follow from the rest. */
export type TicketRecord = Omit<
  Ticket,
  'eventName' | 'placeName' | 'zoneName' | 'buyerName' | 'seasonName'
>;

/** Everything that was sold before the first day, the same every time the server starts. */
export function makeTickets(demo: DemoStart): readonly TicketRecord[] {
  return demo.world.venues.tickets.map((ticket, index) => ({
    ...ticket,
    number: ticketNumber(index + 1),
    code: ticketCode(`${demo.configuration.market}/${ticket.id}`),
    // Whoever held these can no longer be asked, so this hold only ends by itself.
    holdCode: undefined,
    needsProof: false,
  }));
}

export const ticketNumber = (number: number) => `T-${20_000 + number}`;

/** The same after every start, so that a printed ticket still works. New ones are random. */
function ticketCode(start: string): string {
  const chance = new Chance(start);
  const letters = Array.from({ length: 8 }, () => chance.pick(LETTERS));
  return normalizeCode(letters.join(''));
}

const LETTERS = [...'23456789ABCDEFGHJKMNPQRSTVWXYZ'];
