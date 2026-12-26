import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/documents/home/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Papers that matter, and what waits for you. */
export const routes = pagesOf(
  {
    domain: 'documents/home',
    access: 'signed-in',
    store: HomeStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'documents-home',
      title: 'Documents home',
      intro: 'What to sign, what ends soon and what came in.',
    },
  ],
);
