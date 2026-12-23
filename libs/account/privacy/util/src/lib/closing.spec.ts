import { closingFrom, isDue } from './closing';

describe(closingFrom, () => {
  it('leaves a month to come back', () => {
    const closing = closingFrom(new Date('2026-03-09T12:00:00Z'));

    expect(closing.closesAt).toBe('2026-04-08T12:00:00.000Z');
    expect(isDue(closing, new Date('2026-04-08T11:59:00Z'))).toBe(false);
    expect(isDue(closing, new Date('2026-04-08T12:00:00Z'))).toBe(true);
  });
});
