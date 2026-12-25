import { timeUntil } from './time-until';

describe(timeUntil, () => {
  const now = Date.parse('2026-03-09T12:00:00Z');

  it('counts days, hours and minutes', () => {
    expect(timeUntil('2026-03-11T15:20:30Z', now)).toMatchObject({
      days: 2,
      hours: 3,
      minutes: 20,
    });
  });

  it.each(['2026-03-08T12:00:00Z', undefined])('is over for %s', (end) => {
    expect(timeUntil(end, now)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      milliseconds: 0,
    });
  });
});
