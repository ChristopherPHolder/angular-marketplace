import { Partner, Verdict, partnersIn, worstOf } from './judge';

describe(partnersIn, () => {
  it('reads the words of the seller, and does not guess at others', () => {
    const partners = partnersIn(
      {
        columns: [
          { name: 'with', label: 'With', type: 'text' },
          { name: 'how', label: 'How', type: 'text' },
          { name: 'why', label: 'Why', type: 'text' },
        ],
        lines: [
          { with: 'Oak', how: 'Good', why: '' },
          { with: 'Pine', how: 'careful', why: 'It is soft' },
          { with: 'Wet wood', how: 'NO', why: 'It peels' },
          { with: 'Cork', how: 'perhaps', why: '' },
          { with: '', how: 'good', why: '' },
        ],
      },
      { good: ['good'], careful: ['careful'], bad: ['no'] },
    );

    expect(partners).toEqual([
      { name: 'Oak', verdict: 'good', why: '' },
      { name: 'Pine', verdict: 'careful', why: 'It is soft' },
      { name: 'Wet wood', verdict: 'bad', why: 'It peels' },
      { name: 'Cork', verdict: 'unknown', why: '' },
    ]);
  });
});

describe(worstOf, () => {
  it.each<[Verdict[], Verdict | undefined]>([
    [[], undefined],
    [['good', 'good'], 'good'],
    [['good', 'unknown'], 'unknown'],
    [['careful', 'unknown', 'good'], 'careful'],
    [['good', 'bad', 'careful'], 'bad'],
  ])('of %j is %s', (verdicts, worst) => {
    const partners = verdicts.map(
      (verdict): Partner => ({ name: verdict, verdict, why: '' }),
    );

    expect(worstOf(partners)).toBe(worst);
  });
});
