import { measuresFor, reasonsFor } from './measures';

describe(measuresFor, () => {
  const all = { listings: true, people: true };

  it('depends on what was reported', () => {
    expect(measuresFor('listing', all)).toContain('take-down');
    expect(measuresFor('person', all)).toContain('block');
    expect(measuresFor('listing', all)).not.toContain('block');
  });

  it('offers nothing somebody may not do', () => {
    expect(measuresFor('listing', { ...all, listings: false })).toEqual([
      'nothing',
    ]);
    expect(measuresFor('review', { ...all, people: false })).toEqual([
      'nothing',
    ]);
  });
});

describe(reasonsFor, () => {
  it('has words whenever somebody has to be told', () => {
    expect(reasonsFor('take-down')?.every(({ words }) => words)).toBe(true);
    expect(reasonsFor('nothing')).toBeUndefined();
  });
});
