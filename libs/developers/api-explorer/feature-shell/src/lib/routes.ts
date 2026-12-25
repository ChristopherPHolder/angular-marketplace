import { pagesOf } from '@marketplace/core/kinds/feature';
import { ApiExplorerStore } from '@marketplace/developers/api-explorer/data-access';
import { API_KEY_VIEWS } from '@marketplace/entities/api-key/ui';

/** Trying a request before writing any code. */
export const routes = pagesOf(
  {
    domain: 'developers/api-explorer',
    access: 'signed-in',
    store: ApiExplorerStore,
    views: API_KEY_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'api-explorer',
      title: 'Api explorer',
      intro: 'Every request there is, to try with a test key.',
    },
    {
      page: 'detail',
      name: 'endpoint',
      title: 'Endpoint',
    },
  ],
);
