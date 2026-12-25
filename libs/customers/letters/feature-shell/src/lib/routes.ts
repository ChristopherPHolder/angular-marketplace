import { pagesOf } from '@marketplace/core/kinds/feature';
import { LettersStore } from '@marketplace/customers/letters/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Letters to customers. */
export const routes = pagesOf(
  {
    domain: 'customers/letters',
    access: 'permission',
    store: LettersStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'letters',
      title: 'Letters',
      intro: 'What was written to whom, and what is still a draft.',
      always: { kind: 'record' },
    },
    {
      page: 'detail',
      name: 'letter',
      title: 'Letter',
    },
    {
      page: 'create',
      name: 'write-a-letter',
      title: 'Write a letter',
      intro: 'Short sentences and a clear next step.',
      submit: 'Save the letter',
      done: 'Saved. Read it once more before it goes out.',
    },
  ],
);
