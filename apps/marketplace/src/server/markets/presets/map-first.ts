import { Preset } from '../market-definition';
import { DETAILS, LANDING, RESULTS, section } from '../page-parts';

/** Places before products. */
export const mapFirst: Preset = {
  name: 'map first',
  configuration: {
    frame: 'header-and-footer',
    pages: {
      [LANDING]: {
        template: 'search-first',
        slots: {
          hero: [
            section('stack', ['discovery/landing/hero']),
            section('stack', ['search/query/search-bar'], { gap: 'small' }),
          ],
          main: [
            section('stack', ['blocks/places/area-map']),
            section('stack', ['blocks/carousels/listing-carousel']),
            section('stack', ['discovery/categories/category-grid']),
          ],
          extra: [section('stack', ['discovery/landing/trust-strip'])],
        },
      },
      [RESULTS]: {
        template: 'split-map',
        slots: {
          summary: [section('stack', ['search/results/sort-menu'])],
          filters: [
            section('stack', [
              'search/filters/quick-filters',
              'search/filters/active-filters',
            ]),
          ],
          map: [section('stack', ['search/results/result-map'])],
          main: [
            section('stack', [
              'search/results/result-list',
              'search/results/no-results',
            ]),
          ],
        },
      },
      [DETAILS]: {
        template: 'gallery-first',
        slots: {
          media: [section('stack', ['listing/details/gallery'])],
          summary: [
            section('stack', [
              'listing/details/key-facts',
              'listing/viewings/viewing-slots',
            ]),
          ],
          main: [
            section('stack', ['listing/details/description'], {
              width: 'reading',
            }),
            section('stack', ['listing/details/specifications']),
            section('stack', ['listing/location/map']),
          ],
          side: [section('stack', ['listing/sellers/seller-card'])],
          related: [
            section('stack', ['discovery/recommendations/similar-listings']),
          ],
        },
      },
    },
    interactions: {
      'opening-a-listing': 'go-to-the-page',
      'pointing-at-a-card': 'lift',
      'swiping-a-card': 'next-image',
      'loading-more': 'endless',
      'applying-filters': 'with-a-result-count',
      'moving-a-carousel': 'arrows',
      'appearing-on-screen': 'nothing',
      'changing-page': 'fade',
      searching: 'as-you-type',
      scrolling: 'normal',
      waiting: 'skeleton',
      confirming: 'ask-first',
      'showing-feedback': 'toast',
    },
  },
};
