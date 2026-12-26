import { DateTime, Effect } from 'effect';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Conflict,
  DataSource,
  Invalid,
  OnServer,
} from '@marketplace/core/sources/util';
import type {
  DoorDesk,
  PlaceDesk,
} from '@marketplace/entities/ticket/contract';
import {
  admissionOf,
  resaleProblem,
  Ticket,
  TICKET_KIND,
  TicketDraft,
} from '@marketplace/entities/ticket/model';
import {
  choosePlaces,
  isOnSale,
  isPlaceTaken,
  zoneAt,
} from '@marketplace/entities/venue-event/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { randomId, readableCode } from '@marketplace/toolkit/ids';
import type { Money } from '@marketplace/toolkit/money';
import { Hall } from './hall';
import { TicketRecord, makeTickets, ticketNumber } from './make-tickets';

const HOLD_MINUTES = 10;
const MOST_AT_ONCE = 50;

/**
 * Tickets that live in memory, and the desk that sells them. Every check and what is
 * written because of it happen without a pause, so without a `yield*` in between. That
 * is what makes sure that a place is sold once: JavaScript does one thing at a time. A
 * database would need a unique index on event and place, and this file is where it
 * would be asked.
 */
export function createDemoTicketSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Ticket, TicketDraft> & OnServer<PlaceDesk> & OnServer<DoorDesk> {
  const demo = connection.market(market);
  const hall = new Hall(demo);

  const settle = (item: TicketRecord): Ticket => ({
    ...item,
    eventName: demo.nameOf('venue-event', item.eventId),
    placeName: hall.nameOfPlace(item.eventId, item.placeId),
    zoneName: hall.zoneOf(item.eventId, item.placeId)?.name ?? '',
    buyerName: item.buyerId ? demo.nameOf('user', item.buyerId) : undefined,
    seasonName: item.seasonId
      ? demo.nameOf('season', item.seasonId)
      : undefined,
  });
  const table = demo.tableOf(TICKET_KIND, makeTickets, settle);
  const bookingsOf = (eventId: string) =>
    table.all().filter((one) => one.eventId === eventId);

  /** Whatever it is made from, a new ticket looks like this. */
  const begin = (
    draft: TicketDraft,
    id: string,
    now: string,
  ): TicketRecord => ({
    status: 'valid',
    ...draft,
    id,
    number: ticketNumber(Number(id.slice('demo:'.length))),
    code: readableCode(),
    price: priceOf(draft),
    bookedAt: now,
  });
  const priceOf = ({
    channel,
    eventId,
    placeId,
    needsProof,
    seasonId,
  }: TicketDraft): Money => {
    const zone = hall.zoneOf(eventId, placeId);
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
    before: Ticket | undefined,
    now: Date,
  ): string | undefined => {
    if (!isPlaceTaken(ticket, now)) return undefined;
    const isSamePlace =
      before?.placeId === ticket.placeId && before.eventId === ticket.eventId;
    if (before && isSamePlace && isPlaceTaken(before, now)) return undefined;
    const others = bookingsOf(ticket.eventId).filter(
      ({ id }) => id !== ticket.id,
    );
    if (
      others.some(
        (one) => one.placeId === ticket.placeId && isPlaceTaken(one, now),
      )
    ) {
      return 'Somebody else has this place';
    }
    return hall.isPlace(ticket.eventId, ticket.placeId)
      ? undefined
      : "This hall doesn't have that place";
  };

  const source = demoSource<Ticket, TicketDraft, TicketRecord>({
    kind: TICKET_KIND,
    table,
    begin,
    settle: (item, now) => {
      const isIn = item.status === 'inside' || item.status === 'outside';
      return settle({
        ...item,
        enteredAt: isIn ? (item.enteredAt ?? now) : undefined,
        askingPrice: item.status === 'offered' ? item.askingPrice : undefined,
      });
    },
    problem: (after, before, now) => {
      if (after.status === 'offered') {
        const limit = hall.event(after.eventId)?.resaleLimit ?? 0;
        const reason = after.askingPrice
          ? resaleProblem(after, after.askingPrice, limit)
          : 'Say what you ask for it';
        if (reason) return reason;
      }
      return placeProblem(after, before, new Date(now));
    },
  });

  const heldBy = (holdCode: string) =>
    table
      .all()
      .filter((one) => one.holdCode === holdCode && one.status === 'reserved');

  return {
    ...source,

    create: (draft) =>
      Effect.suspend(() =>
        hall.open(draft.eventId)
          ? source.create(draft)
          : hall.missing(draft.eventId),
      ),

    change: (id, changes) =>
      Effect.suspend(() => {
        const eventId = changes.eventId ?? table.get(id)?.eventId;
        // Without one there is no such ticket, and the source says so.
        return eventId === undefined || hall.open(eventId)
          ? source.change(id, changes)
          : hall.missing(eventId);
      }),

    hold: Effect.fnUntraced(function* ({
      eventId,
      places,
      reduced = [],
      keepRest = false,
      buyerId,
      minutes = HOLD_MINUTES,
    }) {
      const time = yield* DateTime.nowAsDate;
      const now = time.toISOString();
      const opened = hall.open(eventId);
      if (!opened) return yield* hall.missing(eventId);
      const { event, plan } = opened;
      if (!isOnSale(event, time))
        return yield* new Conflict({
          message: 'There are no tickets right now',
        });
      const most = Math.min(event.ticketsEach, MOST_AT_ONCE);
      if (!places.length || places.length > most) {
        return yield* new Invalid({
          message: `Choose between 1 and ${most} places`,
        });
      }
      const { placeIds, gone } = choosePlaces(
        plan,
        event,
        bookingsOf(eventId),
        places,
        time,
      );
      if (!placeIds.length || (gone.length && !keepRest))
        return { tickets: [], gone };
      const holdCode = randomId();
      const reservedUntil = demo.at(minutes / (24 * 60), now);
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
              now,
            ),
            status: 'reserved',
            reservedUntil,
            holdCode,
          }),
        ),
      );
      return { holdCode, tickets, gone, until: reservedUntil };
    }),

    release: (holdCode) =>
      Effect.sync(() => {
        for (const { id } of heldBy(holdCode)) table.delete(id);
      }),

    confirm: Effect.fnUntraced(function* (
      holdCode,
      { buyerId, holderNames = [], channel, desk, paidWith } = {},
    ) {
      const time = yield* DateTime.nowAsDate;
      const now = time.toISOString();
      const held = heldBy(holdCode);
      if (!held.length || held.some((one) => !isPlaceTaken(one, time))) {
        return yield* new Conflict({
          message: 'These places were kept for too long and are free again',
        });
      }
      const [{ eventId }] = held;
      if (!hall.open(eventId)) return yield* hall.missing(eventId);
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
            bookedAt: now,
          }),
        ),
      );
    }),

    admit: Effect.fnUntraced(function* (
      eventId,
      { id: scanId, code, at, gate, leaves },
    ) {
      const written = plain(code);
      const found = table
        .all()
        .find((one) => one.code && plain(one.code) === written);
      const result = admissionOf(found, { eventId, leaves });
      if (!found || (result !== 'welcome' && result !== 'goodbye'))
        return { scanId, result, ticket: found };
      if (!hall.open(eventId)) return yield* hall.missing(eventId);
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
    }),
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
