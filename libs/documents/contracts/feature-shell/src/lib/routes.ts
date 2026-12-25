import { pagesOf } from '@marketplace/core/kinds/feature';
import { ContractsStore } from '@marketplace/documents/contracts/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Agreements with others. */
export const routes = pagesOf(
  {
    domain: 'documents/contracts',
    access: 'signed-in',
    store: ContractsStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'contracts',
      title: 'Contracts',
      intro: 'Who you agreed what with, and when it ends.',
      always: { kind: 'contract' },
    },
    {
      page: 'detail',
      name: 'contract',
      title: 'Contract',
    },
    {
      page: 'create',
      name: 'contract-editor',
      title: 'Contract editor',
      intro: 'Start with the parts you know, and add the rest later.',
      submit: 'Save the draft',
      done: 'The draft is saved.',
    },
  ],
);
