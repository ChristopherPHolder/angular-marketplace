import { countNew } from './newest';

describe(countNew, () => {
  const search = { seenAt: '2026-05-10T12:00:00.000Z' };
  const cameAt = ['2026-05-12T12:00:00.000Z', '2026-05-11T12:00:00.000Z'];

  it('counts what came since somebody looked', () => {
    const before = '2026-05-09T12:00:00.000Z';

    expect(
      countNew(search, { total: 9, shown: [], cameAt: [...cameAt, before] }),
    ).toBe(2);
  });

  it('admits that there may be more than it saw', () => {
    expect(countNew(search, { total: 9, shown: [], cameAt })).toBe('2+');
    expect(countNew(search, { total: 2, shown: [], cameAt })).toBe(2);
  });
});
