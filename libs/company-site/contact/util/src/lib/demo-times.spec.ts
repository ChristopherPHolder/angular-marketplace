import { demoDays } from './demo-times';

const HOURS = {
  opens: '09:00',
  closes: '11:00',
  minutes: 45,
  days: 2,
  notice: 24,
};

describe(demoDays, () => {
  it('skips the weekend, and what is too soon', () => {
    // A Thursday morning.
    const found = demoDays(HOURS, new Date('2026-03-05T09:30:00Z'));

    expect(found).toEqual([
      { day: '2026-03-06', times: ['2026-03-06T09:45:00.000Z'] },
      {
        day: '2026-03-09',
        times: ['2026-03-09T09:00:00.000Z', '2026-03-09T09:45:00.000Z'],
      },
    ]);
  });

  it('has nothing when the hours make no sense', () => {
    expect(
      demoDays({ ...HOURS, closes: '08:00' }, new Date('2026-03-05T09:30:00Z')),
    ).toEqual([]);
  });
});
