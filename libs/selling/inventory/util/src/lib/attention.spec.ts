import { daysLeft, endingWithin, runningOut } from './attention';

const now = new Date('2026-03-10T12:00:00Z');

describe('listings that need attention', () => {
  it('finds what runs out, and what most people look at first', () => {
    const listing = (
      status: 'live' | 'paused',
      quantity: number,
      views = 1,
    ) => ({
      status,
      quantity,
      views,
    });

    expect(
      runningOut(
        [
          listing('live', 2),
          listing('live', 0, 5),
          listing('live', 0, 90),
          listing('paused', 0),
          listing('live', 9),
        ],
        2,
      ),
    ).toEqual([
      listing('live', 0, 90),
      listing('live', 0, 5),
      listing('live', 2),
    ]);
  });

  it('finds what ends soon, but not what is over', () => {
    const ends = (endsAt?: string) => ({ status: 'live' as const, endsAt });
    const today = ends('2026-03-10T18:00:00Z');
    const thursday = ends('2026-03-12T12:00:00Z');

    expect(
      endingWithin(
        [
          thursday,
          ends(),
          today,
          ends('2026-03-09T12:00:00Z'),
          ends('2026-04-09T12:00:00Z'),
        ],
        7,
        now,
      ),
    ).toEqual([today, thursday]);
    expect(daysLeft(today, now)).toBe(1);
  });
});
