import { pagesOf } from '@marketplace/core/kinds/feature';
import { LabelsStore } from '@marketplace/documents/labels/data-access';

/** Sticking a name on boxes and folders. */
export const routes = pagesOf(
  { domain: 'documents/labels', access: 'signed-in', store: LabelsStore },
  [
    {
      page: 'own-list',
      name: 'label-layouts',
      title: 'Label layouts',
      intro: 'Layouts that fit the sheets you buy.',
      columns: [
        { name: 'name', label: 'Name', type: 'text' },
        { name: 'widthMm', label: 'Width in mm', type: 'number' },
        { name: 'heightMm', label: 'Height in mm', type: 'number' },
        { name: 'perSheet', label: 'Per sheet', type: 'number' },
      ],
    },
    {
      page: 'ask',
      name: 'label-designer',
      title: 'Label designer',
      intro: 'The size of one label, and what stands on it.',
      submit: 'Save the layout',
      done: 'The layout is saved. Print a test page first.',
      steps: [
        {
          name: 'Size',
          schema: {
            fields: [
              {
                name: 'nameLayout',
                label: 'Name of the layout',
                type: 'text',
                required: true,
              },
              {
                name: 'widthMm',
                label: 'Width in mm',
                type: 'number',
                required: true,
                min: 10,
                max: 210,
              },
              {
                name: 'heightMm',
                label: 'Height in mm',
                type: 'number',
                required: true,
                min: 10,
                max: 297,
              },
            ],
          },
        },
        {
          name: 'On it',
          schema: {
            fields: [
              { name: 'showTitle', label: 'Show the title', type: 'yes-no' },
              { name: 'showNumber', label: 'Show the number', type: 'yes-no' },
              { name: 'showBarCode', label: 'Show a bar code', type: 'yes-no' },
              { name: 'extraLine', label: 'Extra line', type: 'text' },
            ],
          },
        },
      ],
    },
  ],
);
