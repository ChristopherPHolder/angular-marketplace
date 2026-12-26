import { pagesOf } from '@marketplace/core/kinds/feature';
import { SpendAnalysisStore } from '@marketplace/sourcing/spend-analysis/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** Understanding where company money goes. */
export const routes = pagesOf(
  {
    domain: 'sourcing/spend-analysis',
    access: 'permission',
    store: SpendAnalysisStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'spend-records',
      title: 'Spend records',
      intro: 'Figures on spend, one measure at a time.',
    },
    {
      page: 'detail',
      name: 'spend-breakdown',
      title: 'Spend breakdown',
    },
    {
      page: 'ask',
      name: 'upload-spend-data',
      title: 'Upload spend data',
      intro: 'Bring invoice lines from your finance system.',
      submit: 'Start the upload',
      done: 'We are reading the data. Classification follows.',
      steps: [
        {
          name: 'File',
          schema: {
            fields: [
              {
                name: 'sourceSystem',
                label: 'Source system',
                type: 'text',
                required: true,
              },
              {
                name: 'linkFile',
                label: 'Link to the file',
                type: 'link',
                required: true,
              },
              {
                name: 'periodFrom',
                label: 'Period from',
                type: 'date',
                required: true,
              },
              {
                name: 'period',
                label: 'Period to',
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
      name: 'spend-cube',
      title: 'Spend cube',
      intro: 'Spend by category, supplier and unit together.',
      notes: [
        {
          heading: 'Off contract',
          text: 'Purchases outside agreements are the first place to look.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'classify-spend',
      title: 'Classify spend',
      intro: 'Give unclassified lines a category.',
      submit: 'Save the class',
      done: 'Saved. Similar lines follow it.',
      steps: [
        {
          name: 'Class',
          schema: {
            fields: [
              {
                name: 'supplierLineText',
                label: 'Supplier or line text',
                type: 'text',
                required: true,
              },
              {
                name: 'category',
                label: 'Category',
                type: 'text',
                required: true,
              },
              {
                name: 'applyPastRecords',
                label: 'Apply to past records',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
