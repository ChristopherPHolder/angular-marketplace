import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/integrations/home/data-access';
import { SOURCE_CONNECTION_VIEWS } from '@marketplace/entities/source-connection/ui';

/** Links to other systems, and whether they work. */
export const routes = pagesOf(
  {
    domain: 'integrations/home',
    access: 'permission',
    store: HomeStore,
    views: SOURCE_CONNECTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'connections',
      title: 'Connections',
      intro: 'Every connected system and its last run.',
    },
    {
      page: 'detail',
      name: 'connection-detail',
      title: 'Connection detail',
    },
    {
      page: 'create',
      name: 'set-up-a-connection',
      title: 'Set up a connection',
      intro: 'Name the system and how often to ask it.',
      submit: 'Set it up',
      done: 'The connection is saved. Test it before the first run.',
    },
    {
      page: 'overview',
      name: 'integration-health',
      title: 'Integration health',
      intro: 'Success rates and speed across all connections.',
    },
    {
      page: 'ask',
      name: 'rotate-credentials',
      title: 'Rotate credentials',
      intro: 'Change keys before they expire, without a gap.',
      submit: 'Rotate them',
      done: 'The new credentials are in use. The old ones stop tonight.',
      steps: [
        {
          name: 'Connection',
          schema: {
            fields: [
              {
                name: 'connectionName',
                label: 'Connection name',
                type: 'text',
                required: true,
              },
              {
                name: 'newKeyToken',
                label: 'New key or token',
                type: 'password',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Switch',
          schema: {
            fields: [
              {
                name: 'oldKeyStops',
                label: 'Old key stops after how many hours',
                type: 'number',
                required: true,
                min: 0,
                max: 72,
              },
            ],
          },
        },
      ],
    },
  ],
);
