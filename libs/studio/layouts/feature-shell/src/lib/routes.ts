import { pagesOf } from '@marketplace/core/kinds/feature';

/** What goes where on a page. */
export const routes = pagesOf(
  { domain: 'studio/layouts', access: 'permission', isAlwaysOn: true },
  [
    {
      page: 'own',
      name: 'pages',
      title: 'Pages',
      load: async () =>
        (await import('@marketplace/studio/layouts/feature-pages')).PagesPage,
    },
    {
      page: 'own',
      name: 'layout-editor',
      title: 'Layout editor',
      load: async () =>
        (await import('@marketplace/studio/layouts/feature-layout-editor'))
          .LayoutEditorPage,
    },
    {
      page: 'own',
      name: 'choose-a-frame',
      title: 'Choose a frame',
      load: async () =>
        (await import('@marketplace/studio/layouts/feature-choose-a-frame'))
          .ChooseAFramePage,
    },
    {
      page: 'own',
      name: 'choose-a-page-template',
      title: 'Choose a page template',
      load: async () =>
        (
          await import(
            '@marketplace/studio/layouts/feature-choose-a-page-template'
          )
        ).ChooseAPageTemplatePage,
    },
  ],
);
