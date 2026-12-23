import {
  type HallPart,
  type HallPlan,
  capacityOf,
  groupFinder,
  hasPlace,
  placesIn,
} from '@marketplace/toolkit/hall-plan';
import type { Money } from '@marketplace/toolkit/money';
import { Chance } from './chance';
import { HALLS } from './halls';
import { CITIES, City } from './made-up-names';
import type { WorldPerson } from './world';

export interface WorldVenue {
  readonly id: string;
  readonly name: string;
  readonly kind:
    | 'theatre'
    | 'concert-hall'
    | 'arena'
    | 'conference-center'
    | 'open-air';
  readonly status: 'draft' | 'open' | 'closed';
  readonly city: City;
  readonly description: string;
  readonly plan: HallPlan;
  readonly rooms: readonly string[];
  readonly capacity: number;
}
export interface WorldZone {
  readonly id: string;
  readonly name: string;
  readonly color: string;
  readonly price: Money;
  /** For people who show why, such as students. */
  readonly reduced?: Money;
  readonly places: readonly string[];
  readonly includes?: string;
}
export interface WorldHold {
  readonly id: string;
  readonly name: string;
  readonly reason:
    | 'guests'
    | 'press'
    | 'technology'
    | 'sponsor'
    | 'sale'
    | 'other';
  readonly places: readonly string[];
  readonly until?: string;
  readonly note?: string;
}
export interface WorldEvent {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly kind:
    | 'concert'
    | 'theatre'
    | 'conference'
    | 'fair'
    | 'sport'
    | 'party';
  readonly status:
    | 'draft'
    | 'announced'
    | 'on-sale'
    | 'paused'
    | 'over'
    | 'cancelled';
  readonly venueId: string;
  readonly doorsAt: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly fromAge?: number;
  readonly ticketsEach: number;
  /** In percent of what it cost. */
  readonly resaleLimit: number;
  readonly zones: readonly WorldZone[];
  readonly holds: readonly WorldHold[];
}
export interface WorldSeason {
  readonly id: string;
  readonly name: string;
  readonly venueId: string;
  readonly eventIds: readonly string[];
  readonly discount: number;
  readonly status: 'draft' | 'on-sale' | 'ended';
}
/** One place at one event that belongs to somebody. */
export interface WorldTicket {
  readonly id: string;
  readonly eventId: string;
  readonly placeId: string;
  readonly status:
    | 'reserved'
    | 'valid'
    | 'offered'
    | 'inside'
    | 'outside'
    | 'cancelled';
  readonly buyerId: string;
  readonly holderName: string;
  readonly channel: 'online' | 'door' | 'guest' | 'season';
  readonly seasonId?: string;
  readonly price: Money;
  readonly bookedAt: string;
  readonly reservedUntil?: string;
  readonly enteredAt?: string;
  readonly gate?: string;
  readonly askingPrice?: Money;
  readonly desk?: string;
  readonly paidWith?: 'cash' | 'card';
}

/** Halls, what happens in them and who comes. */
export interface VenueWorld {
  readonly venues: readonly WorldVenue[];
  readonly events: readonly WorldEvent[];
  readonly seasons: readonly WorldSeason[];
  readonly tickets: readonly WorldTicket[];
  nameOf(kind: VenueKind, id: string): string | undefined;
}
export type VenueKind = 'venue' | 'venue-event' | 'season';

const HOUR = 3_600_000;
const DAY = 24 * HOUR;

const VENUES = [
  [
    'Tidewater Hall',
    'concert-hall',
    'concert-hall',
    0,
    'Every seat has a view of the stage.',
    ['Main hall', 'Foyer'],
  ],
  [
    'Old Mint Theatre',
    'theatre',
    'theatre',
    1,
    'A former mint with a painted ceiling.',
    ['Main hall', 'Rehearsal room'],
  ],
  [
    'Westbrook Dome',
    'arena',
    'arena',
    4,
    'Seats on three sides, and room to stand inside.',
    ['Inside', 'Hall of flags'],
  ],
  [
    'Lantern Works',
    'conference-center',
    'conference-center',
    2,
    'Daylight, short ways and a room for every size.',
    ['Main hall', 'Workshop', 'Studio', 'Foyer'],
  ],
  [
    'Quay Meadow',
    'open-air',
    'open-air',
    3,
    'By the water. Bring a jacket.',
    ['Meadow'],
  ],
  [
    'Orchard Rooms',
    'theatre',
    'dinner',
    5,
    'Twelve round tables and a small stage.',
    ['Dining room', 'Garden'],
  ],
  ['Mill Yard', 'concert-hall', 'unfinished', 0, 'Opens next year.', ['Yard']],
] as const;

/**
 * [title, subtitle, kind, hall, days from now, hours, status, how many of the places are sold].
 * The first one is on right now, and the second one tonight.
 */
const EVENTS: readonly (readonly [
  string,
  string,
  WorldEvent['kind'],
  number,
  number,
  number,
  WorldEvent['status'],
  number,
])[] = [
  [
    'Makers and Menders',
    'Two days about things that last',
    'conference',
    4,
    -0.08,
    9,
    'on-sale',
    0.85,
  ],
  ['Low Tide', 'Two voices and a cello', 'concert', 1, 0.1, 3, 'on-sale', 0.8],
  [
    'A Winter’s Errand',
    'A play for five people and one door',
    'theatre',
    2,
    1.1,
    2.5,
    'on-sale',
    0.7,
  ],
  [
    'The Copper Row',
    'The whole new record, then the old songs',
    'concert',
    3,
    6,
    3,
    'on-sale',
    0.72,
  ],
  ['Low Tide', 'The second evening', 'concert', 1, 8, 3, 'on-sale', 0.45],
  [
    'Supper with Stories',
    'Four courses, three tales',
    'party',
    6,
    9,
    4,
    'on-sale',
    0.9,
  ],
  [
    'A Winter’s Errand',
    'A play for five people and one door',
    'theatre',
    2,
    11,
    2.5,
    'on-sale',
    0.35,
  ],
  [
    'Quiet Machines',
    'How to build what nobody hears',
    'conference',
    4,
    15,
    8,
    'on-sale',
    0.3,
  ],
  [
    'Paper Boats',
    'A concert for people from three years',
    'concert',
    1,
    22,
    1.5,
    'on-sale',
    0.25,
  ],
  [
    'The Understudy',
    'Nobody knows the lines. That is the play',
    'theatre',
    2,
    26,
    2,
    'on-sale',
    0.2,
  ],
  [
    'Harbour Lights',
    'Six bands by the water',
    'concert',
    5,
    40,
    8,
    'on-sale',
    0.3,
  ],
  [
    'Fennel and Rust',
    'Songs from a small kitchen',
    'concert',
    1,
    45,
    2.5,
    'announced',
    0,
  ],
  ['The Last Lamp', 'First night', 'theatre', 2, 60, 2.5, 'draft', 0],
  [
    'Night Swimming',
    'Electronic music until late',
    'party',
    3,
    30,
    6,
    'paused',
    0.1,
  ],
  [
    'The Copper Row',
    'Try-out in a small room',
    'concert',
    1,
    -12,
    2.5,
    'over',
    0.7,
  ],
  ['The Understudy', 'Preview', 'theatre', 2, -5, 2, 'over', 0.6],
  [
    'Open Harbour',
    'Cancelled because of the storm',
    'fair',
    5,
    -2,
    8,
    'cancelled',
    0.1,
  ],
];

/** Which parts of a hall cost what, by the kind of its plan: [name, share of the full price, entries, what comes with it]. */
const ZONES: Readonly<
  Record<
    string,
    readonly (readonly [string, number, readonly string[], string?])[]
  >
> = {
  'concert-hall': [
    ['Front of stage', 0.7, ['F']],
    ['Best seats', 1, ['A/1', 'A/2', 'A/3'], 'A drink in the break'],
    ['Stalls', 0.8, ['A', 'L', 'R']],
    ['Balcony', 0.55, ['B']],
  ],
  theatre: [
    ['First rows', 1, ['P/1', 'P/2', 'P/3', 'Q/1', 'Q/2', 'Q/3']],
    ['Rows 4 to 9', 0.7, ['P', 'Q']],
    ['Boxes', 1.4, ['X', 'Y'], 'Sparkling wine and a programme'],
  ],
  arena: [
    ['Inside', 0.75, ['S']],
    ['Front blocks', 1, ['A', 'H']],
    ['Side blocks', 0.8, ['B', 'G']],
    ['Back', 0.6, ['C', 'D', 'E']],
  ],
  'conference-center': [
    ['Both days', 1, ['M'], 'Lunch on both days'],
    ['Last rows, for students', 0.4, ['M/8', 'M/9']],
  ],
  'open-air': [
    ['Meadow', 0.6, ['M']],
    ['Front', 1, ['F'], 'An entrance of your own'],
    ['Platform', 0.6, ['W']],
  ],
  dinner: [
    ['Near the stage', 1, ['T1', 'T2', 'T3', 'T4'], 'Wine with every course'],
    ['In the room', 0.8, ['T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12']],
  ],
};
const HOLDS: Readonly<
  Record<
    string,
    readonly (readonly [
      string,
      WorldHold['reason'],
      readonly string[],
      string?,
    ])[]
  >
> = {
  'concert-hall': [
    [
      'The press',
      'press',
      ['A/3/7', 'A/3/8', 'A/3/9', 'A/3/10'],
      'They answer until Friday.',
    ],
    ['Sound desk', 'technology', ['A/7/9', 'A/7/10', 'A/7/11', 'A/7/12']],
    ['Family of the band', 'guests', ['L/1']],
  ],
  theatre: [
    ['The house', 'guests', ['X']],
    ['The press', 'press', ['Q/3/2', 'Q/3/4']],
  ],
  arena: [
    ['Sponsors', 'sponsor', ['H/1', 'H/2']],
    ['Lights', 'technology', ['D/5']],
  ],
  'conference-center': [['Speakers', 'guests', ['M/1']]],
};

const idOf = (number: number) => `demo:${number}`;
const named = (
  things: readonly { readonly id: string; readonly name: string }[],
) => new Map(things.map(({ id, name }) => [id, name]));

/** When it starts, the way it is written on a poster: on weekdays, and on weekends. */
const STARTS: Readonly<Record<WorldEvent['kind'], readonly [number, number]>> =
  {
    concert: [20, 20],
    theatre: [19.5, 15],
    conference: [9, 9],
    fair: [10, 10],
    sport: [18.5, 15],
    party: [22, 22],
  };

/** A supper isn't at ten in the evening, and a festival begins in the afternoon. */
const OWN_STARTS: Readonly<Record<string, number>> = {
  'Supper with Stories': 19,
  'Harbour Lights': 15,
};

/**
 * The time on the clock in the hall, written as UTC like every time of an event.
 * So everybody reads the same, wherever they are and wherever the page is drawn.
 */
function timesOf(
  { title, kind }: Pick<WorldEvent, 'title' | 'kind'>,
  days: number,
  hours: number,
  now: number,
): { readonly starts: number; readonly ends: number } {
  const startOn = (day: number) => {
    const isWeekend = [0, 6].includes(new Date(day).getUTCDay());
    return day + (OWN_STARTS[title] ?? STARTS[kind][isWeekend ? 1 : 0]) * HOUR;
  };
  const today = Math.floor(now / DAY) * DAY;
  if (days < 0 && days > -1) {
    // On right now, for two days: from this morning, or since yesterday.
    const starts = startOn(startOn(today) <= now ? today : today - DAY);
    return { starts, ends: starts + DAY + hours * HOUR };
  }
  const starts = startOn(today + Math.round(days) * DAY);
  const ends = starts + hours * HOUR;
  // Tonight is tomorrow night once everybody has gone home.
  return days > 0 && ends <= now
    ? {
        starts: startOn(today + DAY),
        ends: startOn(today + DAY) + hours * HOUR,
      }
    : { starts, ends };
}

/** @param market its name, so the same market always gets the same */
export function makeVenues(
  people: readonly WorldPerson[],
  market: string,
  currency: string,
  now: Date,
): VenueWorld {
  const money = (amount: number): Money => ({
    amount: Math.round(amount * 100) / 100,
    currency,
  });
  const venues = VENUES.map(
    ([name, kind, plan, city, description, rooms], index): WorldVenue => ({
      id: idOf(index + 1),
      name,
      kind,
      status: plan === 'unfinished' ? 'draft' : 'open',
      city: CITIES[city],
      description,
      plan: HALLS[plan],
      rooms,
      capacity: capacityOf(HALLS[plan]),
    }),
  );
  const at = (time: number) => new Date(time).toISOString();
  const events = EVENTS.map(
    (
      [title, subtitle, kind, venue, days, hours, status],
      index,
    ): WorldEvent => {
      const [, , plan] = VENUES[venue - 1];
      const { starts, ends } = timesOf(
        { title, kind },
        days,
        hours,
        now.getTime(),
      );
      const full =
        30 + ((index * 17) % 9) * 5 + (kind === 'conference' ? 120 : 0);
      return {
        id: idOf(index + 1),
        title,
        subtitle,
        kind,
        status,
        venueId: idOf(venue),
        doorsAt: at(starts - HOUR),
        startsAt: at(starts),
        endsAt: at(ends),
        ticketsEach: kind === 'conference' ? 4 : 8,
        resaleLimit: 100,
        fromAge:
          kind === 'party' ? 18 : title === 'The Copper Row' ? 14 : undefined,
        zones: (ZONES[plan] ?? []).map(
          ([name, share, places, includes], at) => ({
            id: `zone-${at + 1}`,
            name,
            color: String(at + 1),
            price: money(Math.round(full * share)),
            reduced:
              kind === 'party'
                ? undefined
                : money(Math.round(Math.round(full * share) * 0.7)),
            places,
            includes,
          }),
        ),
        holds: (HOLDS[plan] ?? []).map(([name, reason, places, note], one) => ({
          id: `hold-${one + 1}`,
          name,
          reason,
          places,
          note,
          // What nobody needs is sold in the last days.
          until: reason === 'press' ? at(starts - 3 * DAY) : undefined,
        })),
      };
    },
  );
  const seasons: readonly WorldSeason[] = [
    {
      id: idOf(1),
      name: 'Friday concerts',
      venueId: idOf(1),
      eventIds: [2, 5, 9, 12].map(idOf),
      discount: 20,
      status: 'on-sale',
    },
    {
      id: idOf(2),
      name: 'Four plays',
      venueId: idOf(2),
      eventIds: [3, 7, 10, 13].map(idOf),
      discount: 25,
      status: 'on-sale',
    },
    {
      id: idOf(3),
      name: 'Everything in the harbour',
      venueId: idOf(5),
      eventIds: [11].map(idOf),
      discount: 10,
      status: 'draft',
    },
    {
      id: idOf(4),
      name: 'Low Tide, both evenings',
      venueId: idOf(1),
      eventIds: [2, 5].map(idOf),
      discount: 15,
      status: 'on-sale',
    },
    {
      id: idOf(5),
      name: 'Last autumn',
      venueId: idOf(1),
      eventIds: [15, 16].map(idOf),
      discount: 20,
      status: 'ended',
    },
  ];
  const tickets = events.flatMap((event, index) =>
    sell(event, EVENTS[index][7], {
      plan: venues[Number(event.venueId.slice(5)) - 1].plan,
      people,
      now: now.getTime(),
      chance: new Chance(`${market}/tickets/${event.id}`),
      season: seasons.find(({ eventIds }) => eventIds.includes(event.id)),
      money,
    }),
  );
  const names: Readonly<Record<VenueKind, ReadonlyMap<string, string>>> = {
    venue: named(venues),
    'venue-event': new Map(events.map(({ id, title }) => [id, title])),
    season: named(seasons),
  };
  return {
    venues,
    events,
    seasons,
    tickets: tickets.map((ticket, index) => ({
      ...ticket,
      id: idOf(index + 1),
    })),
    nameOf: (kind, id) => names[kind].get(id),
  };
}

interface Selling {
  readonly plan: HallPlan;
  readonly people: readonly WorldPerson[];
  readonly now: number;
  readonly chance: Chance;
  readonly season: WorldSeason | undefined;
  money(amount: number): Money;
}

/** People come in twos and threes and sit next to each other. The good places go first. */
function sell(
  event: WorldEvent,
  share: number,
  { plan, people, now, chance, season, money }: Selling,
): readonly Omit<WorldTicket, 'id'>[] {
  if (!share) return [];
  const zoneOf = groupFinder(event.zones);
  const held = event.holds
    .filter(({ until }) => !until || Date.parse(until) > now)
    .flatMap(({ places }) => places);
  const starts = Date.parse(event.startsAt);
  const isOver = event.status === 'over';
  const isOn = !isOver && Date.parse(event.doorsAt) < now;
  const at = (time: number) => new Date(time).toISOString();
  const sold: Omit<WorldTicket, 'id'>[] = [];
  const book = (buyer: WorldPerson, placeIds: readonly string[]) => {
    const isSeason =
      season !== undefined &&
      season.eventIds.length > 1 &&
      chance.happens(0.12);
    const channel = isSeason
      ? 'season'
      : chance.weighted({ online: 9, door: isOver || isOn ? 2 : 1, guest: 1 });
    const isLate = !isOver && !isOn && chance.happens(0.02);
    const booked = isLate
      ? now - 60_000
      : Math.min(now, starts) -
        (channel === 'door'
          ? // At the door people buy in the last hours. The others come by on their way.
            chance.mostlyLow(0.02, isOver || isOn ? 0.1 : 9) * DAY
          : chance.mostlyLow(0.2, 45) * DAY);
    const atDesk = channel === 'door' && {
      desk: chance.pick(['Main desk', 'Main desk', 'Side entrance']),
      paidWith: chance.pick(['cash', 'card', 'card'] as const),
    };
    placeIds.forEach((placeId, index) => {
      const price = zoneOf(placeId)?.price.amount ?? 0;
      const paid =
        channel === 'guest'
          ? 0
          : isSeason
            ? price * (1 - season.discount / 100)
            : price;
      const status = isLate
        ? 'reserved'
        : isOver || isOn
          ? chance.weighted({
              inside: 14,
              outside: isOn ? 2 : 0,
              valid: isOn ? 6 : 1,
            })
          : chance.weighted({
              valid: 40,
              offered: channel === 'guest' ? 0 : 2,
              cancelled: 1,
            });
      const isIn = status === 'inside' || status === 'outside';
      sold.push({
        eventId: event.id,
        placeId,
        status,
        buyerId: buyer.id,
        holderName: index === 0 ? buyer.name : chance.pick(people).name,
        channel,
        seasonId: isSeason ? season.id : undefined,
        price: money(paid),
        bookedAt: at(booked),
        reservedUntil: isLate ? at(now + 9 * 60_000) : undefined,
        enteredAt: isIn
          ? at(
              starts -
                HOUR +
                chance.next() *
                  Math.min(HOUR, Math.max(60_000, now - starts + HOUR)),
            )
          : undefined,
        gate: isIn ? chance.pick(['North', 'South']) : undefined,
        askingPrice:
          status === 'offered'
            ? money(paid * chance.pick([0.8, 1, 1]))
            : undefined,
        ...atDesk,
      });
    });
  };
  const somebody = () =>
    chance.happens(0.04)
      ? people[0]
      : people[chance.between(3, people.length - 1)];
  for (const part of plan.parts) {
    if (!zoneOf(part.id) && part.kind === 'standing') continue;
    if (part.kind === 'standing') {
      const wanted = Math.round(part.capacity * share);
      for (let number = 1; number <= wanted; ) {
        const together = Math.min(chance.between(1, 4), wanted - number + 1);
        book(
          somebody(),
          Array.from(
            { length: together },
            (_, one) => `${part.id}/${number + one}`,
          ),
        );
        number += together;
      }
      continue;
    }
    for (const row of seatsByRow(part)) {
      for (let seat = 0; seat < row.length; ) {
        const together = chance.weighted({ '1': 2, '2': 6, '3': 2, '4': 2 });
        const group = row
          .slice(seat, seat + Number(together))
          .filter((id) => zoneOf(id) && !hasPlace(held, id));
        if (group.length && chance.happens(share)) book(somebody(), group);
        seat += Number(together);
      }
    }
  }
  return sold;
}

function seatsByRow(part: HallPart): readonly (readonly string[])[] {
  const byRow = new Map<string, string[]>();
  for (const { id, row = '', mark } of placesIn(part)) {
    if (mark === 'blocked') continue;
    byRow.set(row, [...(byRow.get(row) ?? []), id]);
  }
  return [...byRow.values()];
}
