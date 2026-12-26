import { pagesOf } from '@marketplace/core/kinds/feature';

/** Forms, offices and stamps. */
export const routes = pagesOf({ domain: 'services/paperwork' }, [
  {
    page: 'own',
    name: 'paperwork-help',
    title: 'Paperwork help',
    load: async () =>
      (await import('@marketplace/services/paperwork/feature-paperwork-help'))
        .PaperworkHelpPage,
  },
  {
    page: 'own',
    name: 'my-paperwork',
    title: 'My paperwork',
    signedIn: true,
    needsId: true,
    load: async () =>
      (await import('@marketplace/services/paperwork/feature-my-paperwork'))
        .MyPaperworkPage,
  },
]);
