import { pagesOf } from '@marketplace/core/kinds/feature';
import { PrintStore } from '@marketplace/content/print/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Catalogues, flyers and labels for paper. */
export const routes = pagesOf(
  {
    domain: 'content/print',
    access: 'permission',
    store: PrintStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'print-layouts',
      title: 'Print layouts',
      intro: 'Layouts that are ready for the printer, and those still in work.',
    },
    {
      page: 'change',
      name: 'print-editor',
      title: 'Print editor',
      intro: 'Check names and prices before it goes to print.',
      submit: 'Save the layout',
      done: 'Saved.',
    },
  ],
);
