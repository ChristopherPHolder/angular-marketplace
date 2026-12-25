import { pagesOf } from '@marketplace/core/kinds/feature';
import { LibraryStore } from '@marketplace/documents/library/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Every paper in one place. */
export const routes = pagesOf(
  {
    domain: 'documents/library',
    access: 'signed-in',
    store: LibraryStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'documents',
      title: 'Documents',
      intro: 'Find any paper by what it is or whom it is about.',
    },
    {
      page: 'detail',
      name: 'document-viewer',
      title: 'Document viewer',
    },
    {
      page: 'overview',
      name: 'compare-documents',
      title: 'Compare documents',
      intro: 'Two papers side by side, to see what changed.',
    },
  ],
);
