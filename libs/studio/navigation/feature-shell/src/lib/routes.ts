import { pagesOf } from '@marketplace/core/kinds/feature';

/** The menus of a market. */
export const routes = pagesOf(
  { domain: 'studio/navigation', access: 'permission', isAlwaysOn: true },
  [
    {
      page: 'own',
      name: 'menus',
      title: 'Menus',
      load: async () =>
        (await import('@marketplace/studio/navigation/feature-menus'))
          .MenusPage,
    },
    {
      page: 'own',
      name: 'menu-editor',
      title: 'Menu editor',
      load: async () =>
        (await import('@marketplace/studio/navigation/feature-menu-editor'))
          .MenuEditorPage,
    },
  ],
);
