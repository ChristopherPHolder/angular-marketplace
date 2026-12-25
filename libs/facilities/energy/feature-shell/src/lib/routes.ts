import { pagesOf } from '@marketplace/core/kinds/feature';
import { EnergyStore } from '@marketplace/facilities/energy/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** Power, heat and water, read and compared. */
export const routes = pagesOf(
  {
    domain: 'facilities/energy',
    access: 'permission',
    store: EnergyStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'meter-readings',
      title: 'Meter readings',
      intro: 'Meters and their latest figures.',
    },
    {
      page: 'detail',
      name: 'meter',
      title: 'Meter',
    },
    {
      page: 'ask',
      name: 'record-a-reading',
      title: 'Record a reading',
      intro: 'Type in what the meter shows today.',
      submit: 'Save the reading',
      done: 'The reading is saved.',
      steps: [
        {
          name: 'Reading',
          schema: {
            fields: [
              {
                name: 'meterNumber',
                label: 'Meter number',
                type: 'text',
                required: true,
              },
              {
                name: 'valueShown',
                label: 'Value shown',
                type: 'number',
                required: true,
                min: 0,
                max: 100000000,
              },
              { name: 'read', label: 'Read on', type: 'date', required: true },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'energy-use',
      title: 'Energy use',
      intro: 'How much each site uses.',
      notes: [
        {
          heading: 'Nights tell the truth',
          text: 'What runs at three in the morning is usually waste.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'set-a-saving-goal',
      title: 'Set a saving goal',
      intro: 'Decide how much to use less.',
      submit: 'Set the goal',
      done: 'The goal is set.',
      steps: [
        {
          name: 'Goal',
          schema: {
            fields: [
              { name: 'site', label: 'Site', type: 'text', required: true },
              {
                name: 'cutPercent',
                label: 'Cut in percent',
                type: 'number',
                required: true,
                min: 1,
                max: 90,
              },
              {
                name: 'reachBy',
                label: 'Reach it by',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
