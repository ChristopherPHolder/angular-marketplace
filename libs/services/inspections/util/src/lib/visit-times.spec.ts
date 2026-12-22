import { visitDays, visitTimes } from './visit-times';

describe(visitTimes, () => {
  it('ends in time for the evening', () => {
    const times = visitTimes('2026-03-09', 90);

    expect(times[0]).toBe('08:00');
    expect(times.at(-1)).toBe('16:30');
    expect(times).toHaveLength(18);
  });

  it('leaves out what would overlap another visit', () => {
    const times = visitTimes('2026-03-09', 60, [
      { startsAt: '2026-03-09T09:00:00Z', endsAt: '2026-03-09T10:00:00Z' },
    ]);

    expect(times.slice(0, 3)).toEqual(['08:00', '10:00', '10:30']);
  });

  it('is empty on a Sunday', () => {
    expect(visitTimes('2026-03-08', 30)).toEqual([]);
  });
});

describe(visitDays, () => {
  it('starts with the next working day', () => {
    // A Saturday.
    expect(visitDays('2026-03-07')).toEqual({
      from: '2026-03-09',
      to: '2026-04-04',
    });
  });
});
