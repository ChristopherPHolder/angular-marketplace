import { ListingType } from '@marketplace/core/configuration/util';
import { attribute, below, beside, shown, table } from './parts';

/** Mechanical, with a past, and opened by somebody who knows what to look for. */
export const watch: ListingType = {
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
    table(
      'size-table',
      'Which case for which wrist',
      [
        { name: 'case', label: 'Case in mm', required: true },
        { name: 'wrist', label: 'Your wrist', unit: 'cm' },
        { name: 'looks', label: 'How it looks' },
      ],
      {
        group: 'Case',
        settings: {
          standard: [
            '34 | 14-15.5 | Small, as in the 1950s',
            '36 | 15.5-16.5 | Classic',
            '38 | 16.5-17.5 | Classic',
            '40 | 17.5-18.5 | Modern',
            '42 | 18.5-20 | Large',
            '44 | 20-22 | Very large',
          ],
        },
      },
    ),
    attribute('thickness', 'Thickness', 'measurement', {
      unit: 'mm',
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
    attribute('deviation', 'Gains in a day', 'measurement', {
      unit: 's',
      group: 'Movement',
    }),
    attribute('features', 'It can', 'multiple-choice', {
      options: [
        'Shows the date',
        'Stops time',
        'Shows a second time zone',
        'Glows in the dark',
        'Shows its movement',
      ],
      filter: 'list',
      group: 'Movement',
    }),
    attribute('included', 'What comes with it', 'multiple-choice', {
      options: ['Box', 'Papers', 'Second strap', 'Spare links', 'Invoice'],
      filter: 'list',
      group: 'Provenance',
    }),
    table(
      'service-book',
      'What was done to it',
      [
        { name: 'day', label: 'Day', type: 'date', required: true },
        { name: 'what', label: 'Work', required: true },
        { name: 'who', label: 'Watchmaker' },
      ],
      { group: 'Provenance' },
    ),
    attribute('last-service', 'Last service', 'date', { group: 'Provenance' }),
    attribute('certificate', 'Checked by', 'certificate', {
      group: 'Provenance',
      options: ['Opened and checked'],
    }),
  ],
  slots: {
    main: [
      below(
        shown('facts/headline-number', {
          numbers: [
            { field: 'diameter', usual: 39 },
            { field: 'thickness', usual: 11, better: 'less' },
            { field: 'reserve', usual: 42, better: 'more' },
            { field: 'deviation', usual: 6, better: 'less' },
          ],
        }),
      ),
      beside(
        shown('sizes/size-finder', {
          title: 'Does it suit your wrist?',
          asksWish: false,
        }),
        shown('sizes/size-table', {
          title: 'Which case for which wrist',
          size: 'diameter',
          note: 'Long lugs make a case look larger than it is',
        }),
        shown('scales/level', {
          title: 'How much water it takes',
          field: 'water',
          levels: [
            { name: 'None', from: 0, means: 'Take it off to wash your hands' },
            { name: 'Splashes', from: 30, means: 'Rain and washing up' },
            { name: 'Swimming', from: 100, means: 'The pool and the sea' },
            { name: 'Diving', from: 200, means: 'With a bottle on your back' },
          ],
        }),
        shown('labels/feature-tags', {
          title: 'What it can',
          known: [
            {
              name: 'Shows its movement',
              means: 'Through a glass in the back',
            },
            {
              name: 'Shows a second time zone',
              means: 'With one more hand, for home or for work',
            },
          ],
        }),
      ),
      below(
        shown('records/dated-log', {
          title: 'What was done to it',
          field: 'service-book',
          gapMonths: 72,
        }),
        shown('checklists/what-is-included', {
          expected: ['Box', 'Papers'],
          offersSearch: false,
        }),
      ),
    ],
  },
};
