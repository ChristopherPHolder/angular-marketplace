import { placeOf, readingTime } from './showing-feedback';

describe(placeOf, () => {
  it('follows the market for bad news only', () => {
    const paid = { text: 'Paid', tone: 'success' } as const;
    const notPaid = { text: 'Not paid', tone: 'danger' } as const;

    expect(placeOf(notPaid, 'dialog')).toBe('dialog');
    expect(placeOf(notPaid, 'banner')).toBe('banner');
    expect(placeOf(paid, 'dialog')).toBe('toast');
  });
});

describe(readingTime, () => {
  it('is longer for more words, and when there is something to press', () => {
    const short = readingTime({ text: 'Saved' });

    expect(short).toBe(4000);
    expect(readingTime({ text: 'word '.repeat(30) })).toBeGreaterThan(10_000);
    expect(readingTime({ text: 'Saved', action: {} })).toBe(8000);
  });

  it('never ends for bad news', () => {
    expect(readingTime({ text: 'Not paid', tone: 'danger' })).toBe(0);
  });
});
