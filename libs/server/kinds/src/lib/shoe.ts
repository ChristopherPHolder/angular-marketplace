import { ListingType } from '@marketplace/core/configuration/util';
import { attribute, below, beside, shown, table } from './parts';

/** From 0 to 10, as somebody who wore a pair would say. */
const feel = (name: string, label: string) =>
  attribute(name, label, 'number', {
    group: 'How it feels',
    settings: { min: 0, max: 10 },
  });

export const shoe: ListingType = {
  label: 'Sneakers',
  attributes: [
    attribute('kind', 'Kind', 'single-choice', {
      options: ['Running', 'Basketball', 'Skate', 'Everyday', 'Trail'],
      filter: 'list',
      onCard: true,
      required: true,
    }),
    attribute('brand', 'Brand', 'person-or-company', {
      settings: { who: 'brand' },
      filter: 'list',
    }),
    attribute('size', 'Size', 'size', {
      options: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45'],
      filter: 'list',
      onCard: true,
      required: true,
    }),
    attribute('fits-like', 'Fits like', 'single-choice', {
      options: ['Smaller', 'True to size', 'Larger'],
      filter: 'list',
    }),
    table(
      'size-table',
      'Sizes of this brand',
      [
        { name: 'eu', label: 'EU', required: true },
        { name: 'uk', label: 'UK' },
        { name: 'us-men', label: 'US men' },
        { name: 'us-women', label: 'US women' },
        { name: 'foot', label: 'Your foot', unit: 'cm' },
      ],
      {
        settings: {
          standard: [
            '36 | 3.5 | 4.5 | 6 | 22.5',
            '37 | 4 | 5 | 6.5 | 23',
            '38 | 5 | 6 | 7.5 | 24',
            '39 | 6 | 7 | 8.5 | 24.5',
            '40 | 6.5 | 7.5 | 9 | 25',
            '41 | 7 | 8 | 9.5 | 26',
            '42 | 8 | 9 | 10.5 | 26.5',
            '43 | 9 | 10 | 11.5 | 27.5',
            '44 | 9.5 | 10.5 | 12 | 28',
            '45 | 10.5 | 11.5 | 13 | 29',
          ],
        },
      },
    ),
    table('worn-by', 'Who wore it', [
      { name: 'who', label: 'Who' },
      { name: 'foot', label: 'Foot', type: 'number', unit: 'cm' },
      { name: 'took', label: 'Took' },
      { name: 'said', label: 'Said' },
    ]),
    attribute('width', 'Width', 'single-choice', {
      options: ['Narrow', 'Normal', 'Wide'],
      filter: 'list',
    }),
    attribute('colour', 'Colour', 'colour', { filter: 'list' }),
    attribute('condition', 'Condition', 'grade', {
      options: ['New with box', 'New without box', 'Worn once', 'Worn'],
      filter: 'list',
      onCard: true,
    }),
    attribute('released', 'Released', 'number', {
      settings: { format: 'year' },
      filter: 'range',
    }),
    attribute('retail-price', 'Price when new', 'price'),
    attribute('upper', 'Upper', 'composition', { group: 'Made of' }),
    attribute('sole', 'Sole', 'single-choice', {
      options: ['Foam', 'Air', 'Gum rubber'],
      group: 'Made of',
      filter: 'list',
    }),
    attribute('weight', 'Weight of one shoe', 'measurement', {
      unit: 'g',
      group: 'Made of',
    }),
    attribute('features', 'Good to know', 'multiple-choice', {
      options: [
        'Waterproof',
        'Reflective',
        'Without animal parts',
        'Insole comes out',
        'Can be resoled',
      ],
      group: 'Made of',
      filter: 'list',
    }),
    feel('cushioning', 'Cushioning'),
    feel('grip', 'Grip'),
    feel('support', 'Support'),
    feel('bend', 'How easily it bends'),
    attribute('tread', 'Tread left', 'measurement', {
      unit: 'mm',
      group: 'What was measured',
    }),
    attribute('foam-pressed', 'Foam pressed together', 'number', {
      settings: { format: 'percent' },
      group: 'What was measured',
    }),
    attribute('included', 'What comes with it', 'multiple-choice', {
      options: [
        'Original box',
        'Spare laces',
        'Receipt',
        'Paper stuffing',
        'Second insoles',
      ],
      filter: 'list',
      group: 'What comes with it',
    }),
    attribute('style-code', 'Style code', 'text', {
      settings: { format: 'code' },
      group: 'Proof',
    }),
    attribute('checked', 'Checked by', 'certificate', { group: 'Proof' }),
  ],
  slots: {
    main: [
      beside(
        shown('sizes/size-finder'),
        shown('sizes/how-it-fits', { title: 'How it fits on the foot' }),
        shown('sizes/size-converter'),
      ),
      below(
        shown('scales/level', {
          title: 'How much this pair was worn',
          field: 'condition',
          levels: [
            {
              name: 'Worn',
              means: 'Creases and a used sole, but nothing is broken',
            },
            {
              name: 'Worn once',
              means: 'Indoors or for an afternoon. You have to look closely',
            },
            {
              name: 'New without box',
              means: 'Never worn. It comes in another box',
            },
            { name: 'New with box', means: 'Never worn, as from the shop' },
          ],
        }),
      ),
      beside(
        shown('scales/wear-meter', {
          title: 'What is left in it',
          parts: [
            { name: 'Tread', field: 'tread', fresh: 5, worn: 1, perYear: 1.6 },
            {
              name: 'Foam',
              field: 'foam-pressed',
              fresh: 0,
              worn: 45,
              perYear: 15,
            },
          ],
        }),
        shown('checklists/what-is-included', {
          expected: ['Original box', 'Spare laces', 'Receipt'],
          showsShare: true,
          offersSearch: false,
        }),
      ),
      beside(
        shown('scales/profile', {
          title: 'How it feels on the foot',
          points: [
            { field: 'cushioning', opposite: 'Firm', usual: 6 },
            { field: 'grip', opposite: 'Slides', usual: 6 },
            { field: 'support', opposite: 'Free', usual: 5 },
            { field: 'bend', name: 'Bends', opposite: 'Stiff', usual: 5 },
          ],
        }),
        shown('labels/suited-for', {
          title: 'What it is good for',
          rules: [
            {
              name: 'Long runs',
              field: 'cushioning',
              is: 'at-least',
              than: '7',
            },
            { name: 'Long runs', field: 'weight', is: 'at-most', than: '320' },
            {
              name: 'Wet streets',
              field: 'features',
              is: 'one-of',
              than: 'Waterproof',
            },
            {
              name: 'Muddy paths',
              field: 'kind',
              is: 'one-of',
              than: 'Trail',
            },
            {
              name: 'Own insoles',
              field: 'features',
              is: 'one-of',
              than: 'Insole comes out',
            },
          ],
        }),
      ),
      beside(
        shown('facts/amount-breakdown', {
          title: 'What the upper is made of',
          field: 'upper',
        }),
        shown('labels/feature-tags', {
          title: 'Good to know',
          known: [
            {
              name: 'Waterproof',
              means: 'A layer below the upper keeps rain out',
            },
            {
              name: 'Reflective',
              means: 'Shines back when a car’s lights are on you',
            },
            {
              name: 'Without animal parts',
              means: 'No leather, and no glue made from bones',
            },
            {
              name: 'Can be resoled',
              means: 'The sole is sewn on, so a cobbler can change it',
            },
          ],
        }),
      ),
    ],
  },
};
