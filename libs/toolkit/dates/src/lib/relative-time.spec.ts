import { relativeTime } from './relative-time';

describe(relativeTime, () => {
  it('uses the largest unit that fits', () => {
    expect(since('2026-03-09T11:59:50Z')).toEqual({
      value: -10,
      unit: 'second',
    });
    expect(since('2026-03-09T09:10:00Z')).toEqual({ value: -2, unit: 'hour' });
    expect(since('2026-02-20T12:00:00Z')).toEqual({ value: -2, unit: 'week' });
    expect(since('2028-06-01T12:00:00Z')).toEqual({ value: 2, unit: 'year' });
  });

  it('never promises more time than there is', () => {
    expect(since('2026-03-09T12:59:59Z')).toEqual({
      value: 59,
      unit: 'minute',
    });
  });

  it('is zero right now', () => {
    expect(since('2026-03-09T11:59:59.500Z')).toEqual({
      value: 0,
      unit: 'second',
    });
  });

  function since(moment: string) {
    return relativeTime(new Date(moment), new Date('2026-03-09T12:00:00Z'));
  }
});
