import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PackagingFootprintStore } from '@marketplace/sustainability/packaging-footprint/data-access';
import { REPORT_VIEWS } from '@marketplace/entities/report/ui';

/** What we wrap goods in, and how much. */
export const routes = pagesOf(
  {
    domain: 'sustainability/packaging-footprint',
    access: 'permission',
    store: PackagingFootprintStore,
    views: REPORT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'packaging-materials',
      title: 'Packaging materials',
      intro: 'Packaging returns and their figures.',
    },
    {
      page: 'detail',
      name: 'packaging-material',
      title: 'Packaging material',
    },
    {
      page: 'ask',
      name: 'record-packaging-weights',
      title: 'Record packaging weights',
      intro: 'Note what each material weighs.',
      submit: 'Save the weights',
      done: 'The weights are saved.',
      steps: [
        {
          name: 'Weights',
          schema: {
            fields: [
              {
                name: 'material',
                label: 'Material',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Cardboard',
                  'Plastic',
                  'Glass',
                  'Metal',
                  'Wood',
                ]),
              },
              {
                name: 'kilogramsUsed',
                label: 'Kilograms used',
                type: 'number',
                required: true,
                min: 0,
                max: 10000000,
              },
              {
                name: 'quarterEnding',
                label: 'Quarter ending',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'recycled-content',
      title: 'Recycled content',
      intro: 'How much of our packaging had a former life.',
      notes: [
        {
          heading: 'Less first',
          text: 'The lightest parcel beats the greenest one.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'file-a-packaging-return',
      title: 'File a packaging return',
      intro: 'The yearly statement to the authorities.',
      submit: 'File it',
      done: 'The return is filed.',
      steps: [
        {
          name: 'Return',
          schema: {
            fields: [
              {
                name: 'countrySale',
                label: 'Country of sale',
                type: 'text',
                required: true,
              },
              {
                name: 'yearReported',
                label: 'Year reported',
                type: 'number',
                required: true,
                min: 2000,
                max: 2100,
              },
              {
                name: 'totalTonnes',
                label: 'Total tonnes',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
              {
                name: 'figuresAreChecked',
                label: 'Figures are checked',
                type: 'yes-no',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
