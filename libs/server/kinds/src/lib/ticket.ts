import { ListingType } from '@marketplace/core/configuration/util';
import { attribute, below, beside, shown, table } from './parts';

export const ticket: ListingType = {
  label: 'Concert ticket',
  attributes: [
    attribute('genre', 'Genre', 'single-choice', {
      options: ['Rock', 'Jazz', 'Electronic', 'Classical', 'Folk', 'Pop'],
      filter: 'list',
      onCard: true,
      required: true,
    }),
    attribute('date', 'Date', 'date', {
      filter: 'range',
      onCard: true,
      required: true,
    }),
    attribute('doors', 'Doors open', 'time', { group: 'The evening' }),
    attribute('starts', 'Starts', 'time', { group: 'The evening' }),
    attribute('length', 'How long', 'duration', { group: 'The evening' }),
    attribute('venue', 'Venue', 'person-or-company', {
      settings: { who: 'company' },
      group: 'The evening',
    }),
    attribute('city', 'City', 'place', { onCard: true }),
    attribute('sample', 'What it sounds like', 'audio', {
      group: 'The evening',
    }),
    table(
      'line-up',
      'Who plays',
      [
        { name: 'who', label: 'On stage', required: true },
        { name: 'part', label: 'Part of the evening' },
        { name: 'minutes', label: 'Minutes', type: 'number', unit: 'min' },
        { name: 'what', label: 'What to expect' },
      ],
      { group: 'The evening' },
    ),
    attribute('loudness', 'How loud it gets', 'measurement', {
      unit: 'dB',
      group: 'The evening',
    }),
    attribute('seat', 'Seat', 'single-choice', {
      options: ['Standing', 'Seated', 'Balcony', 'Box'],
      filter: 'list',
      onCard: true,
    }),
    attribute('row', 'Row', 'number', { group: 'The seat' }),
    attribute('together', 'Seats together', 'number', {
      settings: { format: 'count' },
      filter: 'range',
      group: 'The seat',
    }),
    attribute('view', 'View', 'rating', { group: 'The seat' }),
    attribute('face-value', 'Printed price', 'price'),
    table(
      'blocks',
      'Prices in the hall',
      [
        { name: 'block', label: 'Block', required: true },
        { name: 'place', label: 'What you get' },
        {
          name: 'price',
          label: 'Printed price',
          type: 'number',
          unit: 'money',
        },
        { name: 'left', label: 'Seats left', type: 'number' },
      ],
      { group: 'The seat' },
    ),
    attribute('included', 'In the price', 'multiple-choice', {
      options: ['Cloakroom', 'A drink', 'Ear protection', 'Tram and bus'],
      group: 'The seat',
    }),
    attribute('age', 'For ages', 'number-range', {
      unit: 'years',
      group: 'Getting in',
    }),
    attribute('step-free', 'Without steps', 'yes-or-no', {
      filter: 'yes-no',
      group: 'Getting in',
    }),
    attribute('kind', 'Kind of ticket', 'single-choice', {
      options: ['On the phone', 'On paper'],
      group: 'Getting in',
    }),
    table(
      'to-bring',
      'What to bring',
      [
        { name: 'what', label: 'What', required: true },
        { name: 'why', label: 'Why' },
        { name: 'must', label: 'Nobody gets in without', type: 'yes-no' },
      ],
      { group: 'Getting in' },
    ),
  ],
  slots: {
    main: [
      below(
        shown('records/programme', {
          title: 'Who plays when',
          field: 'line-up',
          part: 'part',
          startsAt: 'starts',
        }),
      ),
      beside(
        shown('scales/level', {
          title: 'How loud it gets',
          field: 'loudness',
          levels: [
            { name: 'Quiet', from: 0, means: 'You hear a chair move' },
            {
              name: 'Like a busy street',
              from: 75,
              means: 'Nobody needs ear protection',
            },
            {
              name: 'Loud',
              from: 90,
              means: 'Bring ear protection for children',
            },
            {
              name: 'Very loud',
              from: 98,
              means: 'Ear protection for everybody. It is free at the door',
            },
          ],
        }),
        shown('scales/suitable-range', {
          title: 'Who can come',
          field: 'age',
          from: 0,
          to: 99,
          unit: 'years',
          asks: true,
          question: 'Age of who comes along',
        }),
      ),
      below(
        shown('records/entry-table', {
          title: 'What others pay',
          field: 'blocks',
        }),
      ),
      beside(
        shown('checklists/requirements', {
          title: 'Before you go',
          field: 'to-bring',
          ready: 'You can go',
        }),
        shown('checklists/what-is-included', {
          title: 'In the price',
          expected: ['Cloakroom', 'Ear protection'],
        }),
      ),
    ],
  },
};
