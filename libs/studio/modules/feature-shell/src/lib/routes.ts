import { pagesOf } from '@marketplace/core/kinds/feature';

/** What a market has. */
export const routes = pagesOf(
  { domain: 'studio/modules', access: 'permission', isAlwaysOn: true },
  [
    {
      page: 'own',
      name: 'modules',
      title: 'Modules',
      load: async () =>
        (await import('@marketplace/studio/modules/feature-modules'))
          .ModulesPage,
    },
    {
      page: 'own',
      name: 'module-settings',
      title: 'Module settings',
      load: async () =>
        (await import('@marketplace/studio/modules/feature-module-settings'))
          .ModuleSettingsPage,
    },
  ],
);
