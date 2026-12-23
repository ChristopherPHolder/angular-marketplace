import { bestShare, chosenOf, groupsOf, shareLeft } from './conditions';

const CONDITIONS = [
  { group: 'Weather', name: 'Warm', percent: 100 },
  { group: 'Speed', name: 'In town', percent: 120 },
  { group: 'Weather', name: 'Freezing', percent: 70 },
  { group: 'Speed', name: 'Fast', percent: 80 },
];

describe(groupsOf, () => {
  it('puts together what is about the same', () => {
    expect(
      groupsOf(CONDITIONS).map(({ name, options }) => [
        name,
        ...options.map((one) => one.name),
      ]),
    ).toEqual([
      ['Weather', 'Warm', 'Freezing'],
      ['Speed', 'In town', 'Fast'],
    ]);
  });
});

describe(shareLeft, () => {
  it.each([
    ['nothing was chosen', {}, 1.2],
    ['it is freezing', { Weather: 'Freezing' }, 0.84],
    ['it is freezing and fast', { Weather: 'Freezing', Speed: 'Fast' }, 0.56],
  ])('knows what is left when %s', (_, chosen, share) => {
    expect(shareLeft(chosenOf(groupsOf(CONDITIONS), chosen))).toBeCloseTo(
      share,
    );
  });

  it('is all of it when nothing makes a difference', () => {
    expect(shareLeft([])).toBe(1);
  });
});

describe(bestShare, () => {
  it('takes the best of everything', () => {
    expect(bestShare(groupsOf(CONDITIONS))).toBeCloseTo(1.2);
  });
});
