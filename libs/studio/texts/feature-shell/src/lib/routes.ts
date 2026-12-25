import { pagesOf } from '@marketplace/core/kinds/feature';

/** Every word of the interface. */
export const routes = pagesOf(
  { domain: 'studio/texts', access: 'permission', isAlwaysOn: true },
  [
    {
      page: 'own',
      name: 'texts',
      title: 'Texts',
      load: async () =>
        (await import('@marketplace/studio/texts/feature-texts')).TextsPage,
    },
    {
      page: 'own',
      name: 'translations',
      title: 'Translations',
      load: async () =>
        (await import('@marketplace/studio/texts/feature-translations'))
          .TranslationsPage,
    },
  ],
);
