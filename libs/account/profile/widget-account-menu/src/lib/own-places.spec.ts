import { ownPlaceAt, ownSections } from './own-places';

describe(ownSections, () => {
  it('leaves out what a market does without', () => {
    const buying = ownSections((module) => module !== 'orders/returns').find(
      ({ label }) => label === 'Buying',
    );

    expect(buying?.places.map(({ label }) => label)).toEqual([
      'My purchases',
      'Orders',
      'Invoices',
      'My offers',
      'My bids',
      'Favourites',
      'Saved searches',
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
