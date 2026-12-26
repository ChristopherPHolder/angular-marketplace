import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DataSourcesStore } from '@marketplace/reporting/data-sources/data-access';
import { SOURCE_CONNECTION_VIEWS } from '@marketplace/entities/source-connection/ui';

/** Where report figures come from. */
export const routes = pagesOf(
  {
    domain: 'reporting/data-sources',
    access: 'permission',
    store: DataSourcesStore,
    views: SOURCE_CONNECTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'report-datasets',
      title: 'Report datasets',
      intro: 'Sources feeding the reports.',
    },
    {
      page: 'detail',
      name: 'report-dataset',
      title: 'Report dataset',
    },
    {
      page: 'ask',
      name: 'add-a-dataset',
      title: 'Add a dataset',
      intro: 'Bring more data into reports.',
      submit: 'Add it',
      done: 'The dataset is queued for its first load.',
      steps: [
        {
          name: 'Dataset',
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
                name: 'whereComesFrom',
                label: 'Where it comes from',
                type: 'choice',
                required: true,
                options: toOptions(['Database', 'File', 'Other system']),
              },
              {
                name: 'address',
                label: 'Address',
                type: 'link',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Care',
          schema: {
            fields: [
              {
                name: 'containsPersonalData',
                label: 'Contains personal data',
                type: 'yes-no',
              },
              {
                name: 'ownerEMail',
                label: 'Owner e-mail',
                type: 'email',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'dataset-freshness',
      title: 'Dataset freshness',
      intro: 'Which data is up to date and which is stale.',
    },
    {
      page: 'ask',
      name: 'join-two-datasets',
      title: 'Join two datasets',
      intro: 'Combine them on a field both share.',
      submit: 'Join them',
      done: 'The joined dataset is being built.',
      steps: [
        {
          name: 'Join',
          schema: {
            fields: [
              {
                name: 'firstDataset',
                label: 'First dataset',
                type: 'text',
                required: true,
              },
              {
                name: 'secondDataset',
                label: 'Second dataset',
                type: 'text',
                required: true,
              },
              {
                name: 'matchingField',
                label: 'Matching field',
                type: 'text',
                required: true,
              },
              {
                name: 'keepRowsWithout',
                label: 'Keep rows without a match',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
