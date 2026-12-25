import { pagesOf } from '@marketplace/core/kinds/feature';

/** Colours, corners and letters. */
export const routes = pagesOf(
  { domain: 'studio/themes', access: 'permission', isAlwaysOn: true },
  [
    {
      page: 'own',
      name: 'theme-editor',
      title: 'Theme editor',
      load: async () =>
        (await import('@marketplace/studio/themes/feature-theme-editor'))
          .ThemeEditorPage,
    },
    {
      page: 'own',
      name: 'theme-gallery',
      title: 'Theme gallery',
      load: async () =>
        (await import('@marketplace/studio/themes/feature-theme-gallery'))
          .ThemeGalleryPage,
    },
    {
      page: 'own',
      name: 'style-guide',
      title: 'Style guide',
      load: async () =>
        (await import('@marketplace/studio/themes/feature-style-guide'))
          .StyleGuidePage,
    },
  ],
);
