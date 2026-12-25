import { pagesOf } from '@marketplace/core/kinds/feature';
import { CasesStore } from '@marketplace/communication/cases/data-access';
import { CASE_VIEWS } from '@marketplace/entities/case/ui';

/** When somebody needs a person. */
export const routes = pagesOf(
  {
    domain: 'communication/cases',
    access: 'signed-in',
    store: CasesStore,
    views: CASE_VIEWS,
  },
  [
    {
      page: 'create',
      name: 'contact-us',
      title: 'Contact us',
      intro: 'A person reads it, and answers within a day.',
      submit: 'Send it',
      done: 'We have your message, and answer within a day.',
    },
    {
      page: 'list',
      name: 'my-cases',
      title: 'My cases',
      intro: 'What you asked us, and what we said.',
    },
    {
      page: 'detail',
      name: 'case',
      title: 'Case',
    },
  ],
);
