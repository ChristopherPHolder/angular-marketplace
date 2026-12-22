import { addWorkingDays } from './working-days';

describe(addWorkingDays, () => {
  it.each([
    // 4 May 2026 is a Monday.
    ['within a week', '2026-05-04', 3, '2026-05-07'],
    ['over a weekend', '2026-05-07', 2, '2026-05-11'],
    ['from a Saturday', '2026-05-09', 1, '2026-05-11'],
    ['over two weeks', '2026-05-04', 10, '2026-05-18'],
    ['at once', '2026-05-09', 0, '2026-05-09'],
  ])('counts %s', (_, from, amount, day) => {
    expect(addWorkingDays(from, amount)).toBe(day);
  });
});
