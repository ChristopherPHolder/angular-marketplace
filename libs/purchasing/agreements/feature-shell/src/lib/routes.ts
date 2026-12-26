import { pagesOf } from '@marketplace/core/kinds/feature';
import { AgreementsStore } from '@marketplace/purchasing/agreements/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Contracts with suppliers. */
export const routes = pagesOf(
  {
    domain: 'purchasing/agreements',
    access: 'permission',
    store: AgreementsStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'supply-agreements',
      title: 'Supply agreements',
      intro: 'What was agreed, and until when.',
      always: { kind: 'contract' },
    },
    {
      page: 'detail',
      name: 'supply-agreement',
      title: 'Supply agreement',
    },
    {
      page: 'create',
      name: 'add-an-agreement',
      title: 'Add an agreement',
      intro: 'Put the end date in, or nobody will remember it.',
      submit: 'Save the agreement',
      done: 'Saved. We warn you before it ends.',
    },
  ],
);
