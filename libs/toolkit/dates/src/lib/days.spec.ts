import {
  addDays,
  addMonths,
  dayAt,
  daysBetween,
  daysIn,
  isDay,
  rangesOverlap,
  weekdayOf,
} from './days';

describe('days', () => {
  it('refuses days that do not exist', () => {
    expect(isDay('2028-02-29')).toBe(true);
    expect(isDay('2026-02-29')).toBe(false);
    expect(() => addDays('9 March', 1)).toThrow('"9 March" isn\'t a day');
  });

  it('knows that it is already tomorrow elsewhere', () => {
    const moment = new Date('2026-03-09T23:30:00Z');

    expect(dayAt(moment, 'America/New_York')).toBe('2026-03-09');
    expect(dayAt(moment, 'Asia/Tokyo')).toBe('2026-03-10');
  });

  it('counts over the change to summer time', () => {
    expect(addDays('2026-03-28', 2)).toBe('2026-03-30');
    expect(daysBetween('2026-03-28', '2026-03-30')).toBe(2);
  });

  it('stays in the month when it is shorter', () => {
    expect(addMonths('2026-01-31', 1)).toBe('2026-02-28');
    expect(addMonths('2026-03-31', -13)).toBe('2025-02-28');
  });

  it('lists every day of a range', () => {
    expect(daysIn({ from: '2026-02-27', to: '2026-03-01' })).toEqual([
      '2026-02-27',
      '2026-02-28',
      '2026-03-01',
    ]);
    expect(daysIn({ from: '2026-03-02', to: '2026-03-01' })).toEqual([]);
  });

  it('sees ranges that share a single day', () => {
    const booked = { from: '2026-05-01', to: '2026-05-07' };

    expect(
      rangesOverlap(booked, { from: '2026-05-07', to: '2026-05-09' }),
    ).toBe(true);
    expect(
      rangesOverlap(booked, { from: '2026-05-08', to: '2026-05-09' }),
    ).toBe(false);
  });

  it('starts the week on Monday', () => {
    expect(weekdayOf('2026-03-09')).toBe(1);
    expect(weekdayOf('2026-03-15')).toBe(7);
  });
});
