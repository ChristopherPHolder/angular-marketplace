import { describeSchedule, nextRuns } from './next-runs';
import { Schedule, readSchedule } from './schedule';

// A Monday.
const NOW = new Date('2026-03-09T12:00:00Z');
const runs = (settings: Partial<Schedule>, count = 3, after = NOW) =>
  nextRuns(readSchedule({ from: '2026-01-05', ...settings }), after, count).map(
    (date) => date.toISOString().slice(0, 16),
  );

describe(nextRuns, () => {
  it('starts today when the time is still to come, and never right now', () => {
    expect(runs({ every: 'day', at: '13:00' }, 2)).toEqual([
      '2026-03-09T13:00',
      '2026-03-10T13:00',
    ]);
    expect(runs({ every: 'day', at: '12:00' }, 1)).toEqual([
      '2026-03-10T12:00',
    ]);
  });

  it('knows the days of a week, also of every second one', () => {
    expect(runs({ every: 'week', days: [1, 4], at: '08:00' })).toEqual([
      '2026-03-12T08:00',
      '2026-03-16T08:00',
      '2026-03-19T08:00',
    ]);
    expect(
      runs({ every: 'week', interval: 2, days: [2], at: '08:00' }),
    ).toEqual(['2026-03-17T08:00', '2026-03-31T08:00', '2026-04-14T08:00']);
  });

  it('takes the last day when a month is too short', () => {
    expect(runs({ every: 'month', dayOfMonth: 31, at: '06:00' })).toEqual([
      '2026-03-31T06:00',
      '2026-04-30T06:00',
      '2026-05-31T06:00',
    ]);
    expect(
      runs(
        { every: 'month', dayOfMonth: 31, at: '06:00' },
        2,
        new Date('2028-02-01T00:00:00Z'),
      ),
    ).toEqual(['2028-02-29T06:00', '2028-03-31T06:00']);
  });

  it('leaves out a weekend, or makes up for it on Monday', () => {
    const friday = new Date('2026-03-13T12:00:00Z');

    expect(
      runs({ every: 'day', at: '08:00', weekend: 'skip' }, 2, friday),
    ).toEqual(['2026-03-16T08:00', '2026-03-17T08:00']);
    expect(
      runs(
        { every: 'month', dayOfMonth: 14, at: '08:00', weekend: 'monday' },
        1,
        friday,
      ),
    ).toEqual(['2026-03-16T08:00']);
    // It was planned for Saturday, and it is Sunday now.
    expect(
      runs(
        { every: 'month', dayOfMonth: 14, at: '08:00', weekend: 'monday' },
        1,
        new Date('2026-03-15T12:00:00Z'),
      ),
    ).toEqual(['2026-03-16T08:00']);
  });

  it('keeps to the clock on the wall when it changes', () => {
    const vienna = {
      every: 'day',
      at: '08:00',
      timeZone: 'Europe/Vienna',
    } as const;

    expect(runs(vienna, 2, new Date('2026-03-28T00:00:00Z'))).toEqual([
      '2026-03-28T07:00',
      '2026-03-29T06:00',
    ]);
  });

  it('runs once on the night an hour is missing or comes twice', () => {
    const night = {
      every: 'day',
      at: '02:30',
      timeZone: 'Europe/Vienna',
    } as const;

    expect(runs(night, 2, new Date('2026-03-28T12:00:00Z'))).toEqual([
      '2026-03-29T01:30',
      '2026-03-30T00:30',
    ]);
    expect(runs(night, 2, new Date('2026-10-24T12:00:00Z'))).toEqual([
      '2026-10-25T00:30',
      '2026-10-26T01:30',
    ]);
  });

  it('counts hours from the start', () => {
    expect(runs({ every: 'hour', interval: 5, at: '00:15' }, 2)).toEqual([
      '2026-03-09T13:15',
      '2026-03-09T18:15',
    ]);
    expect(
      runs(
        { every: 'hour', at: '00:15', weekend: 'skip' },
        2,
        new Date('2026-03-13T22:30:00Z'),
      ),
    ).toEqual(['2026-03-13T23:15', '2026-03-16T00:15']);
  });

  it('waits for the day it begins', () => {
    expect(runs({ every: 'day', at: '08:00', from: '2026-04-01' }, 1)).toEqual([
      '2026-04-01T08:00',
    ]);
  });
});

describe(readSchedule, () => {
  it('fills in what is missing or makes no sense', () => {
    expect(
      readSchedule(
        {
          every: 'second',
          at: '25:00',
          days: [9],
          interval: -4,
          timeZone: 'Moon/Crater',
        },
        'Europe/Madrid',
      ),
    ).toEqual({
      every: 'day',
      interval: 1,
      at: '08:00',
      days: [1],
      dayOfMonth: 1,
      weekend: 'run',
      timeZone: 'Europe/Madrid',
      from: '2024-01-01',
    });
  });
});

describe(describeSchedule, () => {
  const text = (settings: Partial<Schedule>) =>
    describeSchedule(readSchedule(settings));

  it('says it the way people would', () => {
    expect(text({ every: 'week', days: [1, 2, 3, 4, 5] }).text).toBe(
      'On weekdays at {time}',
    );
    expect(text({ every: 'week', days: [5], at: '16:00' })).toEqual({
      text: 'Every {day} at {time}',
      values: { count: 1, time: '16:00', days: 1, day: 'Friday' },
    });
    expect(text({ every: 'hour', interval: 4 })).toMatchObject({
      text: 'Every {count} hours',
      values: { count: 4 },
    });
    expect(text({ every: 'month', dayOfMonth: 5, interval: 3 }).text).toBe(
      'On day {day} every {count} months at {time}',
    );
  });
});
