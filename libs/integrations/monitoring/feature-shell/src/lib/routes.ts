import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { MonitoringStore } from '@marketplace/integrations/monitoring/data-access';
import { INCIDENT_VIEWS } from '@marketplace/entities/incident/ui';

/** Alerts about integrations. */
export const routes = pagesOf(
  {
    domain: 'integrations/monitoring',
    access: 'permission',
    store: MonitoringStore,
    views: INCIDENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'integration-alerts',
      title: 'Integration alerts',
      intro: 'Problems happening and recently solved.',
    },
    {
      page: 'detail',
      name: 'integration-alert',
      title: 'Integration alert',
    },
    {
      page: 'settings',
      name: 'create-an-alert',
      title: 'Create an alert',
      intro: 'Hear of trouble before the customers do.',
      submit: 'Save the alert',
      done: 'The alert is watching.',
      steps: [
        {
          name: 'Trigger',
          schema: {
            fields: [
              {
                name: 'watch',
                label: 'Watch',
                type: 'choice',
                options: toOptions([
                  'Failed runs',
                  'Delay',
                  'Missing files',
                  'Error rate',
                ]),
              },
              {
                name: 'alertAbove',
                label: 'Alert above',
                type: 'number',
                min: 1,
                max: 10000,
              },
            ],
          },
        },
        {
          name: 'Notify',
          schema: {
            fields: [
              { name: 'eMailTeam', label: 'E-mail the team', type: 'yes-no' },
              {
                name: 'phoneUrgentCases',
                label: 'Phone for urgent cases',
                type: 'phone',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'uptime',
      title: 'Uptime',
      intro: 'How available each connection was.',
    },
    {
      page: 'ask',
      name: 'silence-an-alert',
      title: 'Silence an alert',
      intro: 'For planned work, not for wishing problems away.',
      submit: 'Silence it',
      done: 'The alert stays quiet until the time you set.',
      steps: [
        {
          name: 'Silence',
          schema: {
            fields: [
              {
                name: 'alertName',
                label: 'Alert name',
                type: 'text',
                required: true,
              },
              { name: 'until', label: 'Until', type: 'date', required: true },
              {
                name: 'reason',
                label: 'Reason',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
