import { isNewIn, savedSearchProblem } from './saved-search-rules';

describe('a saved search', () => {
  it('has to look for something', () => {
    expect(savedSearchProblem({ query: 'sort=price&page=3' })).toBe(
      'Say what you are looking for first',
    );
    expect(savedSearchProblem({ query: 'q=lamp' })).toBeUndefined();
  });

  it('finds new what came after the last look', () => {
    const search = { seenAt: '2026-05-10T12:00:00.000Z' };

    expect(isNewIn(search, '2026-05-10T12:00:01Z')).toBe(true);
    expect(isNewIn(search, '2026-05-10T11:00:00Z')).toBe(false);
  });
});
