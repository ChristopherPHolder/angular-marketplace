import { VenueEvent } from '@marketplace/entities/venue-event/model';
import { EMPTY_HALL, HallPlan } from '@marketplace/toolkit/hall-plan';
import { PLAN_TEMPLATES } from '@marketplace/venues/halls/util';
import { eventSteps } from './event-steps';

const NOW = new Date('2026-03-09T12:00:00Z');
const BANQUET =
  PLAN_TEMPLATES.find(({ id }) => id === 'banquet')?.plan ?? EMPTY_HALL;
const EVERYWHERE = [
  {
    id: 'all',
    name: 'Everywhere',
    color: '1',
    price: { amount: 40, currency: 'EUR' },
    places: BANQUET.parts.map(({ id }) => id),
  },
];

describe(eventSteps, () => {
  it('has nothing to say about an event that is all set', () => {
    expect(stepsOf({})).toEqual([]);
  });

  it('needs a plan before anything else', () => {
    expect(stepsOf({ status: 'draft' }, EMPTY_HALL)).toEqual(['plan-hall']);
  });

  it('asks for prices before it can be announced', () => {
    expect(stepsOf({ status: 'draft', zones: [] })).toEqual(['set-prices']);
  });

  it('counts the places nobody can buy', () => {
    const zones = [{ ...EVERYWHERE[0], places: EVERYWHERE[0].places.slice(1) }];

    const [step] = eventSteps(createEvent({ zones }), BANQUET, NOW);

    expect(step).toEqual({
      kind: 'price-the-rest',
      isBlocking: false,
      count: 8,
    });
  });

  it.each([
    ['draft', 'announce'],
    ['announced', 'start-selling'],
  ] as const)('goes on from %s with %s', (status, step) => {
    expect(stepsOf({ status })).toEqual([step]);
  });

  it('asks about held places only in the last week', () => {
    const holds = [
      { id: 'press', name: 'Press', reason: 'press', places: ['T1'] },
    ] as const;

    expect(stepsOf({ holds })).toEqual([]);
    expect(stepsOf({ holds, startsAt: '2026-03-12T20:00:00Z' })).toEqual([
      'ask-about-holds',
    ]);
  });

  it('only has to be closed once it is over', () => {
    const times = {
      startsAt: '2026-03-08T20:00:00Z',
      endsAt: '2026-03-08T22:00:00Z',
    };

    expect(stepsOf({ ...times, zones: [] })).toEqual(['finish']);
    expect(stepsOf({ ...times, status: 'over' })).toEqual([]);
  });

  function stepsOf(changes: Partial<VenueEvent>, plan: HallPlan = BANQUET) {
    return eventSteps(createEvent(changes), plan, NOW).map(({ kind }) => kind);
  }

  function createEvent(changes: Partial<VenueEvent>): VenueEvent {
    return {
      id: 'demo:1',
      title: 'Low Tide',
      kind: 'concert',
      venueId: 'demo:1',
      venueName: 'Tidewater Hall',
      description: 'With a break of twenty minutes.',
      doorsAt: '2026-05-08T19:00:00Z',
      ticketsEach: 8,
      resaleLimit: 100,
      unavailable: [],
      left: [],
      capacity: 160,
      sold: 0,
      status: 'on-sale',
      zones: EVERYWHERE,
      holds: [],
      startsAt: '2026-05-08T20:00:00Z',
      endsAt: '2026-05-08T22:00:00Z',
      ...changes,
    };
  }
});
