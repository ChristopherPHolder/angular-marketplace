import { PlaceHold, VenueEvent } from '@marketplace/entities/venue-event/model';
import { EMPTY_HALL } from '@marketplace/toolkit/hall-plan';
import { PLAN_TEMPLATES } from '@marketplace/venues/halls/util';
import { holdNumbers, holdRows, holdState } from './hold-rows';

const NOW = new Date('2026-03-09T12:00:00Z');
const PLAN = PLAN_TEMPLATES.find(({ id }) => id === 'club')?.plan ?? EMPTY_HALL;

describe(holdState, () => {
  it.each([
    [undefined, 'open'],
    ['2026-03-20T12:00:00Z', 'open'],
    ['2026-03-11T12:00:00Z', 'soon'],
    ['2026-03-09T11:00:00Z', 'ended'],
  ])('knows how long %s is', (until, state) => {
    expect(holdState({ until }, NOW)).toBe(state);
  });
});

describe(holdNumbers, () => {
  it('counts everybody who could stand there, and what they would pay', () => {
    const zones = [
      {
        id: 'floor',
        name: 'Floor',
        color: '1',
        price: { amount: 10, currency: 'EUR' },
        places: ['S1'],
      },
    ];

    expect(holdNumbers(PLAN, { zones }, { places: ['S1', 'T1/1'] })).toEqual({
      places: 281,
      worth: 2800,
    });
  });
});

describe(holdRows, () => {
  it('starts with what ends first', () => {
    const event = {
      id: 'demo:1',
      venueId: 'demo:1',
      startsAt: '2026-05-08T20:00:00Z',
      zones: [],
      holds: [
        createHold('no end'),
        createHold('later', '2026-03-20T12:00:00Z'),
        createHold('first', '2026-03-10T12:00:00Z'),
      ],
    } as unknown as VenueEvent;

    const rows = holdRows([event], () => PLAN, NOW);

    expect(rows.map(({ hold }) => hold.name)).toEqual([
      'first',
      'later',
      'no end',
    ]);
  });

  const createHold = (name: string, until?: string): PlaceHold => ({
    id: name,
    name,
    reason: 'press',
    places: ['T1'],
    until,
  });
});
