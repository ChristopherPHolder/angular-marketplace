import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Design a dashboard” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Dashboard',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'reportsShow',
          label: 'Reports to show',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Layout',
    schema: {
      fields: [
        {
          name: 'tilesPerRow',
          label: 'Tiles per row',
          type: 'choice',
          options: toOptions(['2', '3', '4']),
        },
        {
          name: 'refreshEvery',
          label: 'Refresh every',
          type: 'choice',
          options: toOptions(['5 minutes', 'Hour', 'Day']),
        },
      ],
    },
  },
];
