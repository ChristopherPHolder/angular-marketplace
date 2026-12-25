import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { BuilderStore } from '@marketplace/reporting/builder/data-access';
import { REPORT_VIEWS } from '@marketplace/entities/report/ui';

/** Making a report step by step. */
export const routes = pagesOf(
  {
    domain: 'reporting/builder',
    access: 'permission',
    store: BuilderStore,
    views: REPORT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'report-drafts',
      title: 'Report drafts',
      intro: 'Reports being put together.',
    },
    {
      page: 'detail',
      name: 'report-draft',
      title: 'Report draft',
    },
    {
      page: 'ask',
      name: 'pick-columns-and-filters',
      title: 'Pick columns and filters',
      intro: 'Fewer columns are easier to read.',
      submit: 'Apply',
      done: 'The preview is updated with your choice.',
      steps: [
        {
          name: 'Columns',
          schema: {
            fields: [
              {
                name: 'dataSet',
                label: 'Data set',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Sales',
                  'Listings',
                  'Sellers',
                  'Payments',
                ]),
              },
              {
                name: 'columns',
                label: 'Columns',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Filters',
          schema: {
            fields: [
              { name: 'fromDate', label: 'From date', type: 'date' },
              {
                name: 'groupBy',
                label: 'Group by',
                type: 'choice',
                options: toOptions(['Day', 'Week', 'Month', 'Category']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'column-usage',
      title: 'Column usage',
      intro: 'Which columns people pick, and which nobody does.',
    },
    {
      page: 'ask',
      name: 'add-a-calculated-field',
      title: 'Add a calculated field',
      intro: 'Margin, share or change: make your own column.',
      submit: 'Add the field',
      done: 'The field appears in your draft.',
      steps: [
        {
          name: 'Field',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'formula',
                label: 'Formula',
                type: 'long-text',
                required: true,
              },
              {
                name: 'shownAs',
                label: 'Shown as',
                type: 'choice',
                options: toOptions(['Number', 'Percent', 'Money']),
              },
            ],
          },
        },
      ],
    },
  ],
);
