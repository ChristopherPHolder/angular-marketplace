import { monthGrid } from './month-grid';

describe(monthGrid, () => {
  it('starts on a Monday and ends on a Sunday', () => {
    const weeks = monthGrid('2026-05', []);

    expect(weeks[0][0]).toMatchObject({ day: '2026-04-27', isOutside: true });
    expect(weeks.at(-1)?.at(-1)).toMatchObject({
      day: '2026-05-31',
      isOutside: false,
    });
    expect(weeks.every((week) => week.length === 7)).toBe(true);
  });

  it('puts everything on its day', () => {
    const show = { startsAt: '2026-05-08T20:00:00.000Z' };

    const day = monthGrid('2026-05', [show])
      .flat()
      .find(({ entries }) => entries.length);

    expect(day).toEqual({
      day: '2026-05-08',
      isOutside: false,
      entries: [show],
    });
  });

  it('needs only four weeks for a February that starts on a Monday', () => {
    expect(monthGrid('2027-02', [])).toHaveLength(4);
  });
});
