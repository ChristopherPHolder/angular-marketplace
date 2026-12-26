import { pagesOf } from '@marketplace/core/kinds/feature';
import { ClientsStore } from '@marketplace/platform/clients/data-access';
import { CLIENT_VIEWS } from '@marketplace/entities/client/ui';

/** Who runs markets on the platform. */
export const routes = pagesOf(
  {
    domain: 'platform/clients',
    access: 'permission',
    isAlwaysOn: true,
    store: ClientsStore,
    views: CLIENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'clients',
      title: 'Clients',
      intro: 'Everyone who runs a market with us.',
    },
    {
      page: 'detail',
      name: 'client',
      title: 'Client',
    },
    {
      page: 'create',
      name: 'set-up-a-client',
      title: 'Set up a client',
      intro: 'A client can have as many markets as their package allows.',
      submit: 'Create the client',
      done: 'Created. They get an e-mail to choose a password.',
    },
  ],
);
