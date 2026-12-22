import { screen } from '@testing-library/dom';
import {
  mountOnListing,
  wordsOfAll,
} from '@marketplace/product/basics/testing';
import { WhatIsIncludedWidget } from './what-is-included-widget';

describe(WhatIsIncludedWidget, () => {
  it('names what a camera comes with, and what it lacks', async () => {
    mountOnListing(WhatIsIncludedWidget, {
      says: { included: ['Strap', 'Battery, 1200 mAh'] },
      fields: { included: { type: 'list' } },
      options: { expected: ['Battery', 'Charger'] },
    });

    expect(wordsOfAll(await screen.findAllByRole('listitem'))).toEqual([
      'Strap',
      'Battery, 1200 mAh',
      'Charger Find one',
    ]);
    const find = screen.getByRole('link', { name: 'Find Charger' });
    await expect
      .poll(() => find.getAttribute('href'))
      .toMatch(/results\?q=Charger$/);
    expect(screen.queryByRole('progressbar')).toBeNull();
  });

  it('says how complete a coin set is', async () => {
    mountOnListing(WhatIsIncludedWidget, {
      says: {
        parts: ['Case | Worn | yes', '1981 penny | | yes', 'Papers | | no'],
      },
      fields: {
        parts: {
          type: 'table',
          settings: {
            columns: [
              { name: 'what', label: 'Part' },
              { name: 'state', label: 'State' },
              { name: 'comes', label: 'There', type: 'yes-no' },
            ],
          },
        },
      },
      options: { field: 'parts', showsShare: true, offersSearch: false },
    });

    const share = await screen.findByRole('progressbar');
    expect(share.getAttribute('aria-valuetext')).toBe('2 of 3 parts');
    expect(share.textContent?.trim()).toBe('66 %');
    expect(wordsOfAll(screen.getAllByRole('listitem'))).toEqual([
      'Case State: Worn',
      '1981 penny',
      'Papers',
    ]);
  });

  it('gives its place back when the seller said nothing', async () => {
    const { host } = mountOnListing(WhatIsIncludedWidget, {
      options: { expected: ['Charger'] },
    });

    await expect.poll(() => host.hidden).toBe(true);
  });
});
