import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Build your own” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Base',
    schema: {
      fields: [
        {
          name: 'model',
          label: 'Model',
          type: 'choice',
          required: true,
          options: toOptions(['Compact', 'Standard', 'Large']),
        },
        {
          name: 'widthCentimetres',
          label: 'Width in centimetres',
          type: 'number',
          required: true,
          min: 40,
          max: 300,
        },
      ],
    },
  },
  {
    name: 'Finish',
    schema: {
      fields: [
        {
          name: 'colour',
          label: 'Colour',
          type: 'choice',
          required: true,
          options: toOptions(['Oak', 'Walnut', 'White', 'Graphite']),
        },
        {
          name: 'surface',
          label: 'Surface',
          type: 'choice',
          options: toOptions(['Matte', 'Glossy', 'Oiled']),
        },
      ],
    },
  },
  {
    name: 'Extras',
    schema: {
      fields: [
        { name: 'drawers', label: 'Drawers', type: 'number', min: 0, max: 8 },
        { name: 'wheels', label: 'With wheels', type: 'yes-no' },
        { name: 'anythingElse', label: 'Anything else?', type: 'long-text' },
      ],
    },
  },
];
