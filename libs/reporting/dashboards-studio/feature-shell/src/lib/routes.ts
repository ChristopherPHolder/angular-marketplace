import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DashboardsStudioStore } from '@marketplace/reporting/dashboards-studio/data-access';
import { REPORT_VIEWS } from '@marketplace/entities/report/ui';

/** Screens made of several reports. */
export const routes = pagesOf(
  {
    domain: 'reporting/dashboards-studio',
    access: 'permission',
    store: DashboardsStudioStore,
    views: REPORT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'custom-dashboards',
      title: 'Custom dashboards',
      intro: 'Dashboards you and your team built.',
    },
    {
      page: 'detail',
      name: 'custom-dashboard',
      title: 'Custom dashboard',
    },
    {
      page: 'ask',
      name: 'design-a-dashboard',
      title: 'Design a dashboard',
      intro: 'Choose what somebody should see first.',
      submit: 'Save the dashboard',
      done: 'The dashboard is saved.',
      steps: [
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
      ],
    },
    {
      page: 'overview',
      name: 'dashboard-adoption',
      title: 'Dashboard adoption',
      intro: 'Who looks at which dashboard.',
    },
    {
      page: 'ask',
      name: 'share-a-dashboard',
      title: 'Share a dashboard',
      intro: 'Give colleagues the same picture.',
      submit: 'Share it',
      done: 'They have the link and the right to view.',
      steps: [
        {
          name: 'Share',
          schema: {
            fields: [
              {
                name: 'dashboardTitle',
                label: 'Dashboard title',
                type: 'text',
                required: true,
              },
              {
                name: 'eMailAddresses',
                label: 'With e-mail addresses',
                type: 'long-text',
                required: true,
              },
              {
                name: 'theyMayChange',
                label: 'They may change it',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
