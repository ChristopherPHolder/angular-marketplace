import { attribute } from './catalog-parts';
import { MarketDefinition } from './market-definition';
import {
  BROWSING,
  MEMBERS,
  RUNNING,
  SELLING,
  SHOPPING,
  TALKING,
} from './module-groups';
import { DETAILS, HOW_IT_WORKS, LANDING, section, widget } from './page-parts';
import { luxury } from './presets';

/** Watches, one at a time. */
export const meridianVale: MarketDefinition = {
  description: 'Mechanical watches with papers, opened and checked first.',
  preset: luxury,
  configuration: {
    market: 'meridian-vale',
    name: 'Meridian & Vale',
    language: 'en',
    currency: 'CHF',
    theme: {
      'color-primary': '#6f5218',
      'color-on-primary': '#ffffff',
      'color-background': '#faf7f1',
      'color-surface': '#f0eadf',
      'color-text': '#1c1913',
      'color-text-muted': '#5f584a',
      'color-border': '#d9cfbc',
      'color-focus': '#1c1913',
      radius: '0px',
      shadow: '0 20px 60px rgb(28 25 19 / 14%)',
      'font-body': '"Optima", "Candara", "Gill Sans", sans-serif',
      'font-heading':
        '"Didot", "Bodoni 72", "Playfair Display", Georgia, serif',
      motion: '450ms',
    },
    texts: {
      [HOW_IT_WORKS]:
        'Each watch is opened and checked before you see it. Ask for more pictures, make an offer, and we keep your payment until it is on your wrist.',
      'What are you looking for?': 'Reference, movement or year',
    },
    modules: [
      ...BROWSING,
      ...SHOPPING,
      ...SELLING,
      ...TALKING,
      ...MEMBERS,
      ...RUNNING,
      'listing/history',
      'listing/viewings',
      'purchase/offers',
      'purchase/escrow',
      'services/insurance',
      'services/valuation',
    ],
    catalog: {
      watch: {
        label: 'Watches',
        attributes: [
          attribute('style', 'Style', 'single-choice', {
            options: ['Dress', 'Diver', 'Chronograph', 'Pilot', 'Field'],
            filter: 'list',
            required: true,
          }),
          attribute('maker', 'Maker', 'person-or-company', {
            settings: { who: 'brand' },
            filter: 'list',
            onCard: true,
          }),
          attribute('reference', 'Reference', 'text', {
            settings: { format: 'code' },
          }),
          attribute('year', 'Year', 'number', {
            settings: { format: 'year' },
            filter: 'range',
            onCard: true,
          }),
          attribute('diameter', 'Diameter', 'measurement', {
            unit: 'mm',
            filter: 'range',
            group: 'Case',
          }),
          attribute('case', 'Case', 'single-choice', {
            options: ['Steel', 'Yellow gold', 'Rose gold', 'Titanium'],
            filter: 'list',
            group: 'Case',
          }),
          attribute('dial', 'Dial', 'colour', { group: 'Case' }),
          attribute('water', 'Water resistant to', 'measurement', {
            unit: 'm',
            group: 'Case',
          }),
          attribute('movement', 'Movement', 'single-choice', {
            options: ['Hand-wound', 'Automatic'],
            filter: 'list',
            group: 'Movement',
          }),
          attribute('reserve', 'Power reserve', 'measurement', {
            unit: 'h',
            group: 'Movement',
          }),
          attribute('box', 'Box', 'yes-or-no', {
            filter: 'yes-no',
            group: 'Provenance',
          }),
          attribute('papers', 'Papers', 'yes-or-no', {
            filter: 'yes-no',
            group: 'Provenance',
          }),
          attribute('last-service', 'Last service', 'date', {
            group: 'Provenance',
          }),
          attribute('certificate', 'Checked by', 'certificate', {
            group: 'Provenance',
            options: ['Opened and checked'],
          }),
        ],
      },
    },
    navigation: [
      { label: 'The house', path: '', icon: 'home' },
      { label: 'Watches', path: 'search/results', icon: 'clock' },
      {
        label: 'Collections',
        path: 'discovery/collections',
        icon: 'gem',
        module: 'discovery/collections',
      },
      {
        label: 'Journal',
        path: 'discovery/guides',
        icon: 'bookmark',
        module: 'discovery/guides',
      },
      {
        label: 'Valuation',
        path: 'services/valuation',
        icon: 'chart',
        module: 'services/valuation',
      },
    ],
    pages: {
      [LANDING]: {
        slots: {
          hero: [
            section('stack', [
              widget('blocks/heroes/video-hero', {
                title: 'Time, taken seriously',
                text: 'Mechanical watches with their papers. A watchmaker opens and checks each one before you see it.',
                label: 'See the watches',
                // No film, only the newest watch.
                video: '',
              }),
            ]),
          ],
        },
      },
      [DETAILS]: {
        template: 'gallery-first',
        slots: {
          main: [
            section('stack', ['listing/details/description'], {
              width: 'reading',
            }),
            section('stack', ['listing/details/specifications']),
          ],
        },
      },
    },
    notifications: [
      { topic: 'offer.accepted', show: 'banner' },
      { topic: 'order.shipped', show: 'toast' },
      { topic: 'search.new-match', show: 'inbox' },
    ],
  },
  // Watches at these prices are often paid in parts.
  sources: {
    quote: [{ use: 'finance-provider' }],
    payout: [{ use: 'finance-provider' }],
  },
};
