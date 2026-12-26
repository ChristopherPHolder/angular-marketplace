import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { MaintenanceStore } from '@marketplace/fleet/maintenance/data-access';

/** Keeping vehicles safe. */
export const routes = pagesOf(
  {
    domain: 'fleet/maintenance',
    access: 'permission',
    store: MaintenanceStore,
  },
  [
    {
      page: 'own-list',
      name: 'maintenance-plan',
      title: 'Maintenance plan',
      intro: 'Inspections and services, with the next one first.',
      columns: [
        { name: 'vehicle', label: 'Vehicle', type: 'text' },
        { name: 'work', label: 'Work', type: 'text' },
        { name: 'due', label: 'Due', type: 'date' },
        { name: 'kilometres', label: 'Kilometres', type: 'number' },
        { name: 'booked', label: 'Booked', type: 'yes' },
      ],
    },
    {
      page: 'ask',
      name: 'report-a-defect',
      title: 'Report a defect',
      intro: 'Say it early, even if it seems small.',
      submit: 'Report it',
      done: 'Reported. The workshop will look at it.',
      steps: [
        {
          name: 'Vehicle',
          schema: {
            fields: [
              { name: 'plate', label: 'Plate', type: 'text', required: true },
              {
                name: 'kilometresNow',
                label: 'Kilometres now',
                type: 'number',
                min: 0,
                max: 2000000,
              },
            ],
          },
        },
        {
          name: 'What is wrong',
          schema: {
            fields: [
              {
                name: 'describeDefect',
                label: 'Describe the defect',
                type: 'long-text',
                required: true,
              },
              {
                name: 'safeDrive',
                label: 'Safe to drive?',
                type: 'choice',
                required: true,
                options: toOptions(['Yes', 'Only back to base', 'No']),
              },
            ],
          },
        },
      ],
    },
  ],
);
