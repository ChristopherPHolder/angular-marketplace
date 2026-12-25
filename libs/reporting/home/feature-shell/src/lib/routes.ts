import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/reporting/home/data-access';
import { REPORT_VIEWS } from '@marketplace/entities/report/ui';

/** Every report, in one place. */
export const routes = pagesOf(
  {
    domain: 'reporting/home',
    access: 'permission',
    store: HomeStore,
    views: REPORT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'report-library',
      title: 'Report library',
      intro: 'Saved reports, your favourites first.',
    },
    {
      page: 'detail',
      name: 'report-view',
      title: 'Report view',
    },
    {
      page: 'create',
      name: 'create-a-report',
      title: 'Create a report',
      intro: 'Start with a name and the figures you want.',
      submit: 'Create it',
      done: 'The report is saved in your library.',
    },
    {
      page: 'overview',
      name: 'reporting-overview',
      title: 'Reporting overview',
      intro: 'Which reports are used and which gather dust.',
    },
    {
      page: 'ask',
      name: 'organise-folders',
      title: 'Organise folders',
      intro: 'Put related reports where people look for them.',
      submit: 'Tidy up',
      done: 'The reports are moved.',
      about: 'user',
      steps: [
        {
          name: 'Folder',
          schema: {
            fields: [
              {
                name: 'folderName',
                label: 'Folder name',
                type: 'text',
                required: true,
              },
              {
                name: 'reportsMove',
                label: 'Reports to move',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Access',
          schema: {
            fields: [
              {
                name: 'whoMayOpen',
                label: 'Who may open it',
                type: 'choice',
                options: toOptions(['Only me', 'My team', 'Everyone']),
              },
            ],
          },
        },
      ],
    },
  ],
);
