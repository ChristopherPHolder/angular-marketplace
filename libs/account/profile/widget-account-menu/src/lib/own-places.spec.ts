import { ownPlaceAt, ownSections } from './own-places';

describe(ownSections, () => {
  it('leaves out what a market does without', () => {
    const points = ownSections((module) => module !== 'account/loyalty').find(
      ({ label }) => label === 'Points',
    );

    expect(points?.places.map(({ label }) => label)).toEqual([
      'Invite friends',
    ]);
  });

  it('leaves out a heading with nothing below it', () => {
    expect(ownSections(() => false)).toEqual([]);
  });
});

describe(ownPlaceAt, () => {
  const sections = ownSections(() => true);

  it('finds the closest place above a page', () => {
    expect(ownPlaceAt(sections, 'account/loyalty/rewards')).toBe(
      'account/loyalty/rewards',
    );
    expect(ownPlaceAt(sections, 'orders/history/order/demo:1')).toBe(
      'orders/history',
    );
  });

  it('knows pages that belong to nobody', () => {
    expect(ownPlaceAt(sections, 'search/results')).toBeUndefined();
    expect(ownPlaceAt(sections, 'account/loyalty-for-all')).toBeUndefined();
  });
});
