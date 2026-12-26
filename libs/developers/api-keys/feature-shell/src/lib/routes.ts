import { pagesOf } from '@marketplace/core/kinds/feature';
import { ApiKeysStore } from '@marketplace/developers/api-keys/data-access';
import { API_KEY_VIEWS } from '@marketplace/entities/api-key/ui';

/** The keys that let programs in. */
export const routes = pagesOf(
  {
    domain: 'developers/api-keys',
    access: 'signed-in',
    store: ApiKeysStore,
    views: API_KEY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'api-keys',
      title: 'Api keys',
      intro:
        'Which keys there are, what they may do, and when each was last used.',
    },
    {
      page: 'create',
      name: 'create-an-api-key',
      title: 'Create an api key',
      intro: 'Give it a name, say what it may do, and when it ends.',
      submit: 'Create the key',
      done: 'The key is made. Copy it now, we show it only once.',
    },
  ],
);
