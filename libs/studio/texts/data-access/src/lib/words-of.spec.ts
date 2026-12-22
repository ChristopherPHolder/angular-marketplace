import { marketMother } from '@marketplace/core/configuration/testing';
import { wordsOf } from './words-of';

describe(wordsOf, () => {
  it('finds what a market wrote, and nothing else', () => {
    const configuration = {
      ...marketMother.sneakers(),
      navigation: [{ label: 'Fresh kicks', path: 'search', icon: 'home' }],
      catalog: {
        shoe: {
          label: 'Shoe',
          attributes: [
            {
              name: 'fit',
              label: 'How it fits',
              type: 'single-choice',
              options: ['Tight', 'Wide', '42'],
            },
          ],
        },
      },
      pages: {
        start: {
          template: 'magazine',
          slots: {
            hero: [
              {
                arrange: 'tabs',
                widgets: [
                  {
                    widget: 'blocks/heroes/search-hero',
                    label: 'Search first',
                    options: { title: 'Walk this way', link: 'search/results' },
                  },
                ],
              },
            ],
          },
        },
      },
    };

    expect(wordsOf(configuration)).toEqual([
      'Fresh kicks',
      'Shoe',
      'How it fits',
      'Tight',
      'Wide',
      'Search first',
      'Walk this way',
    ]);
  });
});
