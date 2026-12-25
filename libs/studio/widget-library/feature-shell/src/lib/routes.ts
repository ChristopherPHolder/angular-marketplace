import { pagesOf } from '@marketplace/core/kinds/feature';

/** The parts of a page. */
export const routes = pagesOf(
  { domain: 'studio/widget-library', access: 'permission', isAlwaysOn: true },
  [
    {
      page: 'own',
      name: 'widgets',
      title: 'Widgets',
      load: async () =>
        (await import('@marketplace/studio/widget-library/feature-widgets'))
          .WidgetsPage,
    },
    {
      page: 'own',
      name: 'widget-options',
      title: 'Widget options',
      load: async () =>
        (
          await import(
            '@marketplace/studio/widget-library/feature-widget-options'
          )
        ).WidgetOptionsPage,
    },
  ],
);
