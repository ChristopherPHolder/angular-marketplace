import { HandoverCheck, depositBack, nextMoment } from './handover';

/** Three nights for 300, with a deposit of 200. */
const STAY = {
  startsAt: '2026-03-10T14:00:00Z',
  endsAt: '2026-03-13T10:00:00Z',
  total: { amount: 300, currency: 'EUR' },
  deposit: { amount: 200, currency: 'EUR' },
};
const check = (changes: Partial<HandoverCheck> = {}): HandoverCheck => ({
  at: '2026-03-13T17:00:00Z',
  marks: [],
  pictures: 0,
  ...changes,
});
const scratch = { point: 'Outside', note: 'A scratch' } as const;

describe(depositBack, () => {
  it('gives back everything on the last day, also in the evening', () => {
    expect(depositBack(STAY, { pickUp: check(), giveBack: check() })).toEqual({
      back: 200,
      kept: [],
    });
  });

  it('counts only what is new', () => {
    const pickUp = check({ marks: [scratch] });
    const giveBack = check({
      marks: [scratch, { point: 'Clean', note: 'Sand everywhere' }],
    });

    expect(depositBack(STAY, { pickUp, giveBack })).toEqual({
      back: 150,
      kept: [{ reason: 'New marks', count: 1, amount: 50 }],
    });
  });

  it('charges a day for every day somebody is late, but never more than it holds', () => {
    const twoDays = check({ at: '2026-03-15T09:00:00Z' });
    const tenDays = check({ at: '2026-03-23T09:00:00Z' });

    expect(depositBack(STAY, { pickUp: check(), giveBack: twoDays }).back).toBe(
      0,
    );
    expect(
      depositBack(STAY, {
        pickUp: check(),
        giveBack: check({ at: '2026-03-14T09:00:00Z' }),
      }),
    ).toEqual({
      back: 100,
      kept: [{ reason: 'Days too late', count: 1, amount: 100 }],
    });
    expect(depositBack(STAY, { pickUp: check(), giveBack: tenDays }).back).toBe(
      0,
    );
  });
});

describe(nextMoment, () => {
  it('goes from the start to the end', () => {
    expect(nextMoment({})).toBe('pickUp');
    expect(nextMoment({ pickUp: check() })).toBe('giveBack');
    expect(nextMoment({ pickUp: check(), giveBack: check() })).toBeUndefined();
  });
});
