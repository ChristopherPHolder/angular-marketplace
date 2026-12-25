import { pagesOf } from '@marketplace/core/kinds/feature';
import { InstalledAppsStore } from '@marketplace/developers/installed-apps/data-access';
import { INSTALLED_APP_VIEWS } from '@marketplace/entities/installed-app/ui';

/** Apps that work in your account. */
export const routes = pagesOf(
  {
    domain: 'developers/installed-apps',
    access: 'signed-in',
    store: InstalledAppsStore,
    views: INSTALLED_APP_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'installed-apps',
      title: 'Installed apps',
      intro: 'What runs in your account, and which asks for more.',
    },
    {
      page: 'detail',
      name: 'app-settings',
      title: 'App settings',
    },
  ],
);
