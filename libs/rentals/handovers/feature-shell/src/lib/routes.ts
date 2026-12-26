import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HandoversStore } from '@marketplace/rentals/handovers/data-access';
import { RENTAL_VIEWS } from '@marketplace/entities/rental/ui';

/** The moment something changes hands. */
export const routes = pagesOf(
  {
    domain: 'rentals/handovers',
    access: 'signed-in',
    store: HandoversStore,
    views: RENTAL_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'handovers-today',
      title: 'Handovers today',
      intro: 'Who picks up today, and what has to be ready.',
    },
    {
      page: 'detail',
      name: 'handover-record',
      title: 'Handover record',
    },
    {
      page: 'ask',
      name: 'record-a-handover',
      title: 'Record a handover',
      intro: 'Note the condition while the renter stands next to you.',
      submit: 'Save the handover',
      done: 'The handover is on record.',
      steps: [
        {
          name: 'Handover',
          schema: {
            fields: [
              {
                name: 'rentalNumber',
                label: 'Rental number',
                type: 'text',
                required: true,
              },
              {
                name: 'meterReading',
                label: 'Meter reading',
                type: 'number',
                min: 0,
                max: 1000000,
              },
              {
                name: 'fuelCharge',
                label: 'Fuel or charge',
                type: 'choice',
                options: toOptions(['Full', 'Three quarters', 'Half', 'Low']),
              },
            ],
          },
        },
        {
          name: 'Condition',
          schema: {
            fields: [
              {
                name: 'visibleDamage',
                label: 'Visible damage',
                type: 'long-text',
              },
              {
                name: 'renterHasChecked',
                label: 'Renter has checked it with you',
                type: 'yes-no',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'handover-punctuality',
      title: 'Handover punctuality',
      intro: 'Whether people pick up and bring back on time.',
      notes: [
        {
          heading: 'Peak hour',
          text: 'Most waiting happens early in the morning. Spread pickups over the first three hours.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'report-missing-parts',
      title: 'Report missing parts',
      intro: 'A key, a cable or a whole attachment did not come back.',
      submit: 'Report it',
      done: 'Noted. We hold it against the rental.',
      steps: [
        {
          name: 'Missing',
          schema: {
            fields: [
              {
                name: 'rentalNumberPart',
                label: 'Rental number for the part',
                type: 'text',
                required: true,
              },
              {
                name: 'missing',
                label: 'What is missing?',
                type: 'text',
                required: true,
              },
              {
                name: 'canAssetStill',
                label: 'Can the asset still be rented?',
                type: 'choice',
                options: toOptions(['Yes', 'No', 'Only partly']),
              },
            ],
          },
        },
      ],
    },
  ],
);
