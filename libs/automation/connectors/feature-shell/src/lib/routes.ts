import { pagesOf } from '@marketplace/core/kinds/feature';
import { ConnectorsStore } from '@marketplace/automation/connectors/data-access';
import { SOURCE_CONNECTION_VIEWS } from '@marketplace/entities/source-connection/ui';

/** Other systems that workflows can use. */
export const routes = pagesOf(
  {
    domain: 'automation/connectors',
    access: 'permission',
    store: ConnectorsStore,
    views: SOURCE_CONNECTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'connectors',
      title: 'Connectors',
      intro: 'Which systems are connected, and whether they answer.',
    },
    {
      page: 'detail',
      name: 'connector',
      title: 'Connector',
    },
    {
      page: 'create',
      name: 'connect-an-account',
      title: 'Connect an account',
      intro: 'Say which system, where it is, and how often to ask.',
      submit: 'Connect it',
      done: 'It is connected. The first run starts now.',
    },
  ],
);
