import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type {
  DoorDesk,
  PlaceDesk,
  TicketSource,
} from '@marketplace/entities/ticket/contract';
import {
  Ticket,
  TicketDraft,
  admissionOf,
  canTicketBecome,
  resaleProblem,
  selectTickets,
  ticketTitle,
} from '@marketplace/entities/ticket/model';
import {
  VenueEvent,
  choosePlaces,
  isOnSale,
  isPlaceTaken,
  zoneAt,
} from '@marketplace/entities/venue-event/model';
import {
  DemoConnection,
  DemoMarket,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { HallPlan, placeName } from '@marketplace/toolkit/hall-plan';
import { randomId, readableCode } from '@marketplace/toolkit/ids';
import type { Money } from '@marketplace/toolkit/money';
import { TicketRecord, makeTickets, ticketNumber } from './make-tickets';

const HOLD_MINUTES = 10;
const MOST_AT_ONCE = 50;
const WORDS = {
  en: ['row', 'seat'],
  de: ['Reihe', 'Platz'],
  es: ['fila', 'asiento'],
} as const;

type EventFacts = Pick<
  VenueEvent,
  | 'id'
  | 'status'
  | 'endsAt'
  | 'venueId'
  | 'zones'
  | 'holds'
  | 'ticketsEach'
  | 'resaleLimit'
>;

/**
 * Tickets that live in memory, and the desk that sells them. Every check and what is
 * written because of it happen without a pause in between. That is what makes sure that a
 * place is sold once: JavaScript does one thing at a time. A database would need a unique
 * index on event and place, and this file is where it would be asked.
 */
export function createDemoTicketSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): TicketSource & PlaceDesk & DoorDesk {
  const demo = connection.market(market);
  const hall = new Hall(demo);

  const settle = (item: TicketRecord): Ticket => ({
    ...item,
    eventName: demo.nameOf('venue-event', item.eventId),
    placeName: hall.nameOfPlace(item.eventId, item.placeId),
    zoneName: hall.zoneNameOf(item.eventId, item.placeId),
    buyerName: item.buyerId ? demo.nameOf('user', item.buyerId) : undefined,
    seasonName: item.seasonId
      ? demo.nameOf('season', item.seasonId)
      : undefined,
  });
  const table = demo.table<Ticket>('ticket', ticketTitle, (start) =>
    makeTickets(start).map(settle),
  );
  const bookingsOf = (eventId: string) =>
    table.all().filter((one) => one.eventId === eventId);

  /** Whatever it is made from, a new ticket looks like this. */
  const begin = (draft: TicketDraft, id: string): TicketRecord => ({
    status: 'valid',
    ...draft,
    id,
    number: ticketNumber(Number(id.slice('demo:'.length))),
    code: readableCode(),
    price: priceOf(draft),
    bookedAt: demo.at(0),
  });
  const priceOf = ({
    channel,
    eventId,
    placeId,
    needsProof,
    seasonId,
  }: TicketDraft): Money => {
    const zone = zoneAt(hall.event(eventId), placeId);
    if (channel === 'guest' || !zone) return demo.money(0);
    if (needsProof && zone.reduced) return zone.reduced;
    const season =
      demo
        .opened<{ id: string; discount: number }>('season')
        ?.get(seasonId ?? '') ??
      demo.world.venues.seasons.find(({ id }) => id === seasonId);
    return season
      ? demo.money(zone.price.amount * (1 - season.discount / 100))
      : zone.price;
  };

  const placeProblem = (
    ticket: Ticket,
    before?: Ticket,
  ): string | undefined => {
    if (!isPlaceTaken(ticket, demo.now())) return undefined;
    const isSamePlace =
      before?.placeId === ticket.placeId && before.eventId === ticket.eventId;
    if (before && isSamePlace && isPlaceTaken(before, demo.now()))
      return undefined;
    const others = bookingsOf(ticket.eventId).filter(
      ({ id }) => id !== ticket.id,
    );
    if (
      others.some(
        (one) =>
          one.placeId === ticket.placeId && isPlaceTaken(one, demo.now()),
      )
    ) {
      return 'Somebody else has this place';
    }
    return hall.isPlace(ticket.eventId, ticket.placeId)
      ? undefined
      : "This hall doesn't have that place";
  };

  const source = demoSource<Ticket, TicketDraft, TicketRecord>({
    label: 'ticket',
    table,
    select: selectTickets,
    begin,
    settle: (item) => {
      const isIn = item.status === 'inside' || item.status === 'outside';
      return settle({
        ...item,
        enteredAt: isIn ? (item.enteredAt ?? demo.at(0)) : undefined,
        askingPrice: item.status === 'offered' ? item.askingPrice : undefined,
      });
    },
    canBecome: canTicketBecome,
    problem: (after, before) => {
      if (after.status === 'offered') {
        const { resaleLimit } = hall.event(after.eventId);
        const reason = after.askingPrice
          ? resaleProblem(after, after.askingPrice, resaleLimit)
          : 'Say what you ask for it';
        if (reason) return reason;
      }
      return placeProblem(after, before);
    },
  });

  const heldBy = (holdCode: string) =>
    table
      .all()
      .filter((one) => one.holdCode === holdCode && one.status === 'reserved');

  return {
    ...source,

    async hold({
      eventId,
      places,
      reduced = [],
      keepRest = false,
      buyerId,
      minutes = HOLD_MINUTES,
    }) {
      const event = hall.event(eventId);
      if (!isOnSale(event, demo.now()))
        throw new ApiError(409, 'There are no tickets right now');
      const most = Math.min(event.ticketsEach, MOST_AT_ONCE);
      if (!places.length || places.length > most) {
        throw new ApiError(400, `Choose between 1 and ${most} places`);
      }
      const { placeIds, gone } = choosePlaces(
        hall.planOf(eventId),
        event,
        bookingsOf(eventId),
        places,
        demo.now(),
      );
      if (!placeIds.length || (gone.length && !keepRest))
        return { tickets: [], gone };
      const holdCode = randomId();
      const reservedUntil = demo.at(minutes / (24 * 60));
      const isReduced = reducedOnes(reduced);
      const tickets = placeIds.map((placeId) =>
        table.put(
          settle({
            ...begin(
              {
                eventId,
                placeId,
                channel: 'online',
                needsProof:
                  isReduced(placeId) &&
                  zoneAt(event, placeId)?.reduced !== undefined,
                buyerId,
              },
              table.nextId(),
            ),
            status: 'reserved',
            reservedUntil,
            holdCode,
          }),
        ),
      );
      return { holdCode, tickets, gone, until: reservedUntil };
    },

    async release(holdCode) {
      for (const { id } of heldBy(holdCode)) table.delete(id);
    },

    async confirm(
      holdCode,
      { buyerId, holderNames = [], channel, desk, paidWith } = {},
    ) {
      const held = heldBy(holdCode);
      if (!held.length || held.some((one) => !isPlaceTaken(one, demo.now()))) {
        throw new ApiError(
          409,
          'These places were kept for too long and are free again',
        );
      }
      return held.map((one, index) =>
        table.put(
          settle({
            ...one,
            status: 'valid',
            channel: channel ?? one.channel,
            desk,
            paidWith,
            buyerId: buyerId ?? one.buyerId,
            holderName: holderNames[index] ?? one.holderName,
            reservedUntil: undefined,
            holdCode: undefined,
            bookedAt: demo.at(0),
          }),
        ),
      );
    },

    async admit(eventId, { id: scanId, code, at, gate, leaves }) {
      const written = plain(code);
      const found = table
        .all()
        .find((one) => one.code && plain(one.code) === written);
      const result = admissionOf(found, { eventId, leaves });
      if (!found || (result !== 'welcome' && result !== 'goodbye'))
        return { scanId, result, ticket: found };
      const isIn = result === 'welcome';
      const ticket = table.put(
        settle({
          ...found,
          status: isIn ? 'inside' : 'outside',
          enteredAt: found.enteredAt ?? at,
          gate: isIn ? (gate ?? found.gate) : found.gate,
        }),
      );
      return { scanId, result, ticket };
    },
  };
}

/** `S` stands for one more person in that area, `A/1/1` for that seat. */
function reducedOnes(asked: readonly string[]): (placeId: string) => boolean {
  const open = [...asked];
  return (placeId) => {
    const index = open.findIndex(
      (one) => placeId === one || placeId.startsWith(`${one}/`),
    );
    if (index >= 0) open.splice(index, 1);
    return index >= 0;
  };
}

/** Somebody who types a code leaves out the dash, or writes it small. */
const plain = (code: string) =>
  code.replace(/[^\p{L}\p{N}]/gu, '').toUpperCase();

/** What this market says about its events and halls, also what was changed today. */
class Hall {
  constructor(private readonly demo: DemoMarket) {}

  event(id: string): EventFacts {
    const { events } = this.demo.world.venues;
    const known = this.demo.opened<VenueEvent>('venue-event')?.get(id);
    if (known) return known;
    const first = events.find((one) => one.id === id);
    if (!first) throw new ApiError(404, `There is no event ${id}`);
    return first;
  }

  planOf(eventId: string): HallPlan {
    const { venueId } = this.event(eventId);
    const known = this.demo
      .opened<{ id: string; plan: HallPlan }>('venue')
      ?.get(venueId);
    const plan =
      known?.plan ??
      this.demo.world.venues.venues.find(({ id }) => id === venueId)?.plan;
    if (!plan) throw new ApiError(404, `There is no hall ${venueId}`);
    return plan;
  }

  isPlace(eventId: string, placeId: string): boolean {
    return placeName(this.planOf(eventId), placeId) !== undefined;
  }

  /** The way it is written on the ticket, in the language of the market. */
  nameOfPlace(eventId: string, placeId: string): string {
    const name = placeName(this.planOf(eventId), placeId);
    if (!name) return placeId;
    const { part, row, seat } = name;
    const [rowWord, seatWord] = WORDS[this.demo.world.language];
    return [
      part,
      ...(row ? [`${rowWord} ${row}`] : []),
      ...(seat ? [`${seatWord} ${seat}`] : []),
    ].join(', ');
  }

  zoneNameOf(eventId: string, placeId: string): string {
    return zoneAt(this.event(eventId), placeId)?.name ?? '';
  }
}
