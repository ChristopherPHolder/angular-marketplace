import { pagesOf } from '@marketplace/core/kinds/feature';
import { HandbookStore } from '@marketplace/staff/handbook/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** How we work. */
export const routes = pagesOf(
  {
    domain: 'staff/handbook',
    access: 'permission',
    store: HandbookStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'handbook',
      title: 'Handbook',
      intro: 'Every page of the handbook.',
      always: { kind: 'handbook' },
    },
    {
      page: 'detail',
      name: 'handbook-page',
      title: 'Handbook page',
    },
  ],
);
