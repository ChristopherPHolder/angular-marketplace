import {
  ConfigurationLayer,
  MarketConfiguration,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';

/**
 * Complete markets that differ where it matters: how things are sold, the language
 * and the look. Say only what the test is about: `marketMother.homes({ currency: 'CHF' })`.
 */
export const marketMother = {
  /** Buying now, with a bag, in English and euros. */
  sneakers: (changes: ConfigurationLayer = {}): MarketConfiguration =>
    mergeConfiguration(
      {
        market: 'sneakers',
        name: 'Sole Trade',
        theme: { 'color-primary': '#0f766e', radius: '4px' },
        modules: ['purchase/bag', 'purchase/checkout', 'listing/reviews'],
        catalog: {
          sneaker: {
            label: 'Sneaker',
            attributes: [
              {
                name: 'size',
                label: 'Size',
                type: 'size',
                options: ['41', '42', '43'],
                filter: 'list',
                required: true,
              },
              { name: 'color', label: 'Color', type: 'colour', onCard: true },
            ],
          },
        },
        navigation: [
          { label: 'Search', path: 'search', icon: 'search' },
          { label: 'Bag', path: 'bag', module: 'purchase/bag' },
          { label: 'Sell', path: 'sell', permission: 'listing.publish' },
        ],
        pages: {
          'listing-details': {
            template: 'two-columns',
            slots: {
              main: [
                {
                  arrange: 'stack',
                  widgets: [
                    { widget: 'listing/details/gallery' },
                    { widget: 'listing/reviews/review-list' },
                  ],
                },
              ],
              side: [
                {
                  arrange: 'stack',
                  widgets: [{ widget: 'purchase/bag/buy-box' }],
                },
              ],
            },
          },
        },
        interactions: { 'opening-a-listing': 'quick-view' },
      },
      changes,
    ),

  /** Making offers instead of using a bag, with different layouts per screen. */
  homes: (changes: ConfigurationLayer = {}): MarketConfiguration =>
    mergeConfiguration(
      {
        market: 'homes',
        name: 'Hearth',
        theme: { 'color-primary': '#6b4226', radius: '12px' },
        texts: { Seller: 'Agent' },
        modules: ['purchase/offers', 'listing/viewings', 'kits/homes'],
        catalog: {
          apartment: {
            label: 'Apartment',
            attributes: [
              {
                name: 'floor-area',
                label: 'Floor area',
                type: 'measurement',
                unit: 'm²',
                filter: 'range',
                onCard: true,
              },
              {
                name: 'balcony',
                label: 'Balcony',
                type: 'yes-or-no',
                filter: 'yes-no',
              },
            ],
          },
        },
        navigation: [
          { label: 'Search', path: 'search', icon: 'search' },
          { label: 'My offers', path: 'offers', module: 'purchase/offers' },
        ],
        frame: { phone: 'bottom-tabs', desktop: 'side-menu' },
        pages: {
          'listing-details': {
            template: { phone: 'gallery-first', desktop: 'sticky-summary' },
            slots: {
              main: [
                {
                  arrange: { phone: 'swiper', desktop: 'even-grid' },
                  widgets: [{ widget: 'listing/details/gallery' }],
                },
              ],
              side: [
                {
                  arrange: 'stack',
                  widgets: [{ widget: 'purchase/offers/offer-button' }],
                },
              ],
            },
          },
        },
        notifications: [{ topic: 'offer.accepted', show: 'banner' }],
      },
      changes,
    ),

  /** In German and francs, to notice what forgot to ask the market. */
  cars: (changes: ConfigurationLayer = {}): MarketConfiguration =>
    mergeConfiguration(
      {
        market: 'cars',
        name: 'Fahrwerk',
        language: 'de-CH',
        currency: 'CHF',
        theme: { 'color-primary': '#b91c1c', radius: '0' },
        texts: { Search: 'Suche', 'Try again': 'Nochmals versuchen' },
        modules: ['purchase/offers', 'services/finance', 'kits/cars'],
        catalog: {
          car: {
            label: 'Auto',
            attributes: [
              {
                name: 'mileage',
                label: 'Kilometerstand',
                type: 'distance',
                unit: 'km',
                filter: 'range',
                onCard: true,
              },
            ],
          },
        },
        navigation: [{ label: 'Search', path: 'search', icon: 'search' }],
      },
      changes,
    ),
};
