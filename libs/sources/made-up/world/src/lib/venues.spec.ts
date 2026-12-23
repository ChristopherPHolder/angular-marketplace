import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { makeWorld } from './world';

const HOUR = 3_600_000;

describe('the events of a made-up house', () => {
  it.each([
    '2026-03-09T12:00:00Z',
    '2026-12-23T01:40:00Z',
    '2026-07-04T22:30:00Z',
  ])('start when people go out, also when it is %s', (now) => {
    const hours = eventsAt(now).map(({ startsAt }) => startsAt.slice(11, 16));

    expect(new Set(hours)).toEqual(
      new Set(hours.filter((hour) => hour >= '09:00' && hour <= '22:00')),
    );
    expect(hours.filter((hour) => hour === '20:00').length).toBeGreaterThan(3);
  });

  it.each([
    '2026-03-09T12:00:00Z',
    '2026-12-23T01:40:00Z',
    '2026-07-04T23:30:00Z',
  ])(
    'always have one that is on, and one to come soon, when it is %s',
    (now) => {
      const [first, second] = eventsAt(now);
      const time = Date.parse(now);

      expect(Date.parse(first.startsAt)).toBeLessThanOrEqual(time);
      expect(Date.parse(first.endsAt)).toBeGreaterThan(time);
      expect(Date.parse(second.endsAt)).toBeGreaterThan(time);
      expect(Date.parse(second.startsAt) - time).toBeLessThan(24 * HOUR);
    },
  );

  it('never puts two of them in one hall at the same time', () => {
    const events = eventsAt('2026-12-23T01:40:00Z').filter(
      ({ status }) => status !== 'cancelled',
    );

    const clashes = events.filter((one) =>
      events.some(
        (other) =>
          other !== one &&
          other.venueId === one.venueId &&
          other.doorsAt < one.endsAt &&
          one.doorsAt < other.endsAt,
      ),
    );

    expect(clashes.map(({ title }) => title)).toEqual([]);
  });

  const eventsAt = (now: string) =>
    makeWorld(
      mergeConfiguration({ market: 'encore', currency: 'EUR' }),
      new Date(now),
    ).venues.events;
});
