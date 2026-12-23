/** What is special about each of them, like ../entities/rules.mjs. */
const MONEY = `import type { Money } from '@marketplace/toolkit/money';`;

export const EVENTS_RULES = {
  venue: {
    exports: ['venueProblem'],
    imports: `import { hallProblems } from '@marketplace/toolkit/hall-plan';`,
    code: `
/** Why this hall can't be open to anybody, in words for people. */
export function venueProblem({ status, plan }: Pick<Venue, 'status' | 'plan'>): string | undefined {
  if (status !== 'open') return undefined;
  if (!plan.parts.length) return 'There is nowhere to sit or stand yet';
  return hallProblems(plan).some(({ isSerious }) => isSerious)
    ? 'Two places have the same name'
    : undefined;
}`,
    tests: `
  it('only opens when every place has a name of its own', () => {
    const { plan } = create();
    const [part] = plan.parts;

    expect(venueProblem(create({ status: 'open' }))).toBeUndefined();
    expect(venueProblem({ status: 'open', plan: { ...plan, parts: [] } })).toBe('There is nowhere to sit or stand yet');
    expect(venueProblem({ status: 'open', plan: { ...plan, parts: [part, part] } })).toBe('Two places have the same name');
    expect(venueProblem({ status: 'draft', plan: { ...plan, parts: [part, part] } })).toBeUndefined();
  });`,
  },

  'venue-event': {
    exports: [
      'activeHolds',
      'cheapestPrice',
      'isOnSale',
      'placesLeft',
      'venueEventProblem',
      'zoneAt',
    ],
    types: ['PlaceHold', 'PriceZone'],
    imports: `${MONEY}\nimport { groupFinder } from '@marketplace/toolkit/hall-plan';`,
    code: `
/** What a place costs, by the most exact entry. Nothing is sold where no price is. */
export function zoneAt({ zones }: Pick<VenueEvent, 'zones'>, placeId: string): PriceZone | undefined {
  return groupFinder(zones)(placeId);
}

export function cheapestPrice({ zones }: Pick<VenueEvent, 'zones'>): Money | undefined {
  return zones
    .filter(({ places }) => places.length)
    .map(({ price }) => price)
    .sort((one, other) => one.amount - other.amount)[0];
}

/** Those that still count. What was kept until yesterday is for everybody now. */
export function activeHolds({ holds = [] }: Pick<VenueEvent, 'holds'>, now: Date): readonly PlaceHold[] {
  return holds.filter(({ until }) => until === undefined || Date.parse(until) > now.getTime());
}

/** Free places, without the ones that are held or in somebody's basket. */
export function placesLeft({ capacity, sold }: Pick<VenueEvent, 'capacity' | 'sold'>): number {
  return Math.max(0, capacity - sold);
}

export function isOnSale({ status, endsAt }: Pick<VenueEvent, 'status' | 'endsAt'>, now: Date): boolean {
  return status === 'on-sale' && Date.parse(endsAt) > now.getTime();
}

/** Why it can't be like this, in words for people. */
export function venueEventProblem(event: VenueEvent): string | undefined {
  if (event.endsAt <= event.startsAt) return 'It ends before it starts';
  if (event.doorsAt && event.doorsAt > event.startsAt) return 'The doors open after it starts';
  if (event.zones.some(({ price }) => price.amount < 0)) return 'A price is less than nothing';
  const ids = event.zones.map(({ id }) => id);
  if (new Set(ids).size !== ids.length) return 'Two price groups are the same';
  if (event.status === 'on-sale' && !cheapestPrice(event)) return 'No place has a price yet';
  return undefined;
}`,
    tests: `
  const zone = (id: string, amount: number, places: readonly string[]) => ({
    id, name: id, color: '1', price: { amount, currency: 'EUR' }, places,
  });

  it('takes the price of the seat before that of the row', () => {
    const event = create({ zones: [zone('back', 20, ['A']), zone('front', 40, ['A/1']), zone('none', 5, [])] });

    expect(zoneAt(event, 'A/1/3')?.id).toBe('front');
    expect(zoneAt(event, 'A/2/3')?.id).toBe('back');
    expect(zoneAt(event, 'B/1/1')).toBeUndefined();
    expect(cheapestPrice(event)?.amount).toBe(20);
  });

  it('forgets a hold once it has ended', () => {
    const hold = { id: 'press', name: 'Press', reason: 'press' as const, places: ['A/1'] };
    const event = create({ holds: [hold, { ...hold, id: 'late', until: '2026-03-09T12:00:00Z' }] });

    expect(activeHolds(event, new Date('2026-03-09T11:00:00Z'))).toHaveLength(2);
    expect(activeHolds(event, new Date('2026-03-09T13:00:00Z')).map(({ id }) => id)).toEqual(['press']);
  });

  it('is only sold with a price, and until it is over', () => {
    const times = { startsAt: '2026-03-09T12:00:00Z', endsAt: '2026-03-09T14:00:00Z' };
    const event = create({ ...times, status: 'on-sale', zones: [zone('all', 20, ['A'])] });

    expect(venueEventProblem(event)).toBeUndefined();
    expect(venueEventProblem({ ...event, zones: [] })).toBe('No place has a price yet');
    expect(venueEventProblem({ ...event, endsAt: times.startsAt })).toBe('It ends before it starts');
    expect(isOnSale(event, new Date('2026-03-09T13:00:00Z'))).toBe(true);
    expect(isOnSale(event, new Date('2026-03-09T15:00:00Z'))).toBe(false);
    expect(placesLeft({ capacity: 10, sold: 12 })).toBe(0);
  });`,
  },

  season: {
    exports: ['seasonProblem', 'seasonsLeft'],
    code: `
/** \`undefined\` when there is no limit. */
export function seasonsLeft({ atMost, sold }: Pick<Season, 'atMost' | 'sold'>): number | undefined {
  return atMost === undefined ? undefined : Math.max(0, atMost - sold);
}

/** Why it can't be like this, in words for people. */
export function seasonProblem({ status, eventIds, startsAt, endsAt, discount }: Season): string | undefined {
  if (endsAt <= startsAt) return 'It ends before it starts';
  if (discount < 0 || discount > 100) return 'The discount makes no sense';
  if (status === 'on-sale' && eventIds.length < 2) return 'A season has two events or more';
  return undefined;
}`,
    tests: `
  it('needs more than one event', () => {
    const season = create({ status: 'on-sale', startsAt: '2026-03-01T12:00:00Z', endsAt: '2026-04-01T12:00:00Z' });

    expect(seasonProblem({ ...season, eventIds: ['demo:1'] })).toBe('A season has two events or more');
    expect(seasonProblem({ ...season, eventIds: ['demo:1', 'demo:2'] })).toBeUndefined();
  });

  it('knows how many are left, if there is a limit', () => {
    expect(seasonsLeft({ atMost: 10, sold: 12 })).toBe(0);
    expect(seasonsLeft({ sold: 12 })).toBeUndefined();
  });`,
  },

  ticket: {
    exports: ['resaleProblem', 'admissionOf'],
    imports: MONEY,
    code: `
/** Why somebody can't ask for this much. \`limit\` is a share of what the ticket cost, in percent. */
export function resaleProblem({ price }: Pick<Ticket, 'price'>, asking: Money, limit: number): string | undefined {
  if (asking.currency !== price.currency) return 'Ask for it in the currency it was bought in';
  if (asking.amount < 0) return 'A price is less than nothing';
  const most = Math.round(price.amount * limit) / 100;
  return asking.amount > most ? 'That is more than the organizer allows' : undefined;
}

/** What the door says to a ticket. Only \`welcome\` and \`goodbye\` change it. */
export type AdmissionResult =
  | 'welcome'
  | 'goodbye'
  | 'already-inside'
  | 'not-inside'
  | 'other-event'
  | 'for-resale'
  | 'not-paid'
  | 'cancelled'
  | 'unknown';

/**
 * Whether a ticket opens the door. The server asks this, and so does a phone at
 * the door without a connection, so both always say the same.
 */
export function admissionOf(
  ticket: Pick<Ticket, 'status' | 'eventId'> | undefined,
  { eventId, leaves = false }: { readonly eventId: string; readonly leaves?: boolean },
): AdmissionResult {
  if (!ticket) return 'unknown';
  if (ticket.eventId !== eventId) return 'other-event';
  switch (ticket.status) {
    case 'reserved':
      return 'not-paid';
    case 'cancelled':
      return 'cancelled';
    case 'offered':
      return 'for-resale';
    case 'inside':
      return leaves ? 'goodbye' : 'already-inside';
    default:
      return leaves ? 'not-inside' : 'welcome';
  }
}`,
    tests: `
  it('keeps the price of a resale within the limit', () => {
    const ticket = create({ price: { amount: 40, currency: 'EUR' } });

    expect(resaleProblem(ticket, { amount: 44, currency: 'EUR' }, 110)).toBeUndefined();
    expect(resaleProblem(ticket, { amount: 44.01, currency: 'EUR' }, 110)).toBe('That is more than the organizer allows');
    expect(resaleProblem(ticket, { amount: 10, currency: 'CHF' }, 110)).toBe('Ask for it in the currency it was bought in');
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
  ] as const)('says to a ticket that is %s (leaving: %s): %s', (status, leaves, result) => {
    expect(admissionOf(create({ status, eventId: 'demo:5' }), { eventId: 'demo:5', leaves })).toBe(result);
  });

  it('knows the evening a ticket is for', () => {
    expect(admissionOf(create({ status: 'valid', eventId: 'demo:4' }), { eventId: 'demo:5' })).toBe('other-event');
    expect(admissionOf(undefined, { eventId: 'demo:5' })).toBe('unknown');
  });`,
  },
};
