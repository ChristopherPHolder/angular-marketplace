import { VenueEvent } from '@marketplace/entities/venue-event/model';
import { inTheWay, momentsOf, typedTimes } from './event-times';

const EVENING = {
  venueId: 'demo:1',
  startsAt: '2026-05-08T20:00:00.000Z',
  endsAt: '2026-05-08T22:00:00.000Z',
};

describe(momentsOf, () => {
  it('ends on the next day when it goes past midnight', () => {
    expect(
      momentsOf({ day: '2026-05-08', starts: '22:00', ends: '01:00' }),
    ).toEqual({
      startsAt: '2026-05-08T22:00:00.000Z',
      endsAt: '2026-05-09T01:00:00.000Z',
    });
  });

  it('opens the doors the day before when it starts at midnight', () => {
    const { doorsAt } = momentsOf({
      day: '2026-05-08',
      starts: '00:00',
      ends: '05:00',
      doors: '23:00',
    });

    expect(doorsAt).toBe('2026-05-07T23:00:00.000Z');
  });
});

describe(typedTimes, () => {
  it('gives back what somebody typed', () => {
    const typed = {
      day: '2026-05-08',
      starts: '22:00',
      ends: '01:00',
      doors: '21:00',
    };

    expect(typedTimes(momentsOf(typed))).toEqual(typed);
  });
});

describe(inTheWay, () => {
  it.each([
    ['at the same time', '21:00', '23:00', true],
    ['with an hour in between', '23:00', '23:30', true],
    ['with time to clear the hall', '00:00', '02:00', false],
  ])('knows what is in the hall %s', (_, from, to, isInTheWay) => {
    const day = from === '00:00' ? '2026-05-09' : '2026-05-08';
    const other = createOther({
      startsAt: `${day}T${from}:00.000Z`,
      endsAt: `${day}T${to}:00.000Z`,
    });

    expect(inTheWay(EVENING, [other]).length > 0).toBe(isInTheWay);
  });

  it('counts from when the doors open', () => {
    const other = createOther({
      doorsAt: '2026-05-08T23:30:00.000Z',
      startsAt: '2026-05-09T01:00:00.000Z',
      endsAt: '2026-05-09T03:00:00.000Z',
    });

    expect(inTheWay(EVENING, [other])).toEqual([other]);
  });

  it('leaves out itself, other halls and what was cancelled', () => {
    const others = [
      createOther({ id: 'demo:1' }),
      createOther({ venueId: 'demo:2' }),
      createOther({ status: 'cancelled' }),
    ];

    expect(inTheWay({ ...EVENING, id: 'demo:1' }, others)).toEqual([]);
  });

  function createOther(changes: Partial<VenueEvent>) {
    return {
      ...EVENING,
      id: 'demo:2',
      status: 'announced' as const,
      ...changes,
    };
  }
});
