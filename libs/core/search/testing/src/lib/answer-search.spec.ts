import { answerSearch, createSearchResult } from './answer-search';

describe(answerSearch, () => {
  const homes = [
    { title: 'Harbour loft', rent: 1200 },
    { title: 'Attic loft', rent: 900 },
  ];

  it('answers the way the backend does', () => {
    const answer = answerSearch(homes, { pageSize: 1 });

    expect(answer({ params: { q: 'loft', sort: 'rent' } })).toMatchObject({
      items: [{ title: 'Attic loft' }],
      total: 2,
    });
    expect(answer({ params: { 'f.rent': '1000..' } })).toMatchObject({
      items: [{ title: 'Harbour loft' }],
    });
  });
});

describe(createSearchResult, () => {
  it('can pretend there are more pages', () => {
    expect(createSearchResult(['a'], { total: 90 })).toMatchObject({
      items: ['a'],
      total: 90,
      pageSize: 24,
    });
  });
});
