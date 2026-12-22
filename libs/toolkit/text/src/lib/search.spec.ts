import { matchesSearch, splitByMatch } from './search';

describe(matchesSearch, () => {
  it('ignores accents, capitals and order', () => {
    expect(matchesSearch('Crème brûlée dish', 'DISH creme')).toBe(true);
    expect(matchesSearch('Crème brûlée dish', 'creme bowl')).toBe(false);
  });
});

describe(splitByMatch, () => {
  it('keeps the original spelling', () => {
    expect(splitByMatch('Café table', 'cafe')).toEqual([
      { text: 'Café', matches: true },
      { text: ' table', matches: false },
    ]);
  });

  it('marks the right letters after one that gets longer', () => {
    expect(splitByMatch('Straße 7', '7')).toEqual([
      { text: 'Straße ', matches: false },
      { text: '7', matches: true },
    ]);
  });

  it('marks nothing for an empty search', () => {
    expect(splitByMatch('Table', ' ')).toEqual([
      { text: 'Table', matches: false },
    ]);
  });
});
