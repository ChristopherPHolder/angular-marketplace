import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { EmissionsStore } from '@marketplace/sustainability/emissions/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** Greenhouse gases, source by source. */
export const routes = pagesOf(
  {
    domain: 'sustainability/emissions',
    access: 'permission',
    store: EmissionsStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'emission-records',
      title: 'Emission records',
      intro: 'Figures by source.',
    },
    {
      page: 'detail',
      name: 'emission-record',
      title: 'Emission record',
    },
    {
      page: 'ask',
      name: 'add-activity-data',
      title: 'Add activity data',
      intro: 'Fuel, power or distance that leads to emissions.',
      submit: 'Add it',
      done: 'The data is counted in.',
      steps: [
        {
          name: 'Activity',
          schema: {
            fields: [
              {
                name: 'source',
                label: 'Source',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Electricity',
                  'Gas',
                  'Diesel',
                  'Flights',
                  'Freight',
                ]),
              },
              {
                name: 'amountUsed',
                label: 'Amount used',
                type: 'number',
                required: true,
                min: 0,
                max: 100000000,
              },
              {
                name: 'monthUse',
                label: 'Month of use',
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
      name: 'emissions-by-source',
      title: 'Emissions by source',
      intro: 'Where the largest share comes from.',
      notes: [
        {
          heading: 'Estimates',
          text: 'Mark what is guessed. Replace it with a measurement when you can.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'upload-a-utility-bill',
      title: 'Upload a utility bill',
      intro: 'A bill is the best proof of what was used.',
      submit: 'Upload',
      done: 'The bill is filed for counting.',
      steps: [
        {
          name: 'Bill',
          schema: {
            fields: [
              {
                name: 'linkBill',
                label: 'Link to the bill',
                type: 'link',
                required: true,
              },
              {
                name: 'supplierUtility',
                label: 'Supplier of the utility',
                type: 'text',
              },
              {
                name: 'periodEnding',
                label: 'Period ending',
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
