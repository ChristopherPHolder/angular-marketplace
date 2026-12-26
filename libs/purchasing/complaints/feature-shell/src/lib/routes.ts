import { pagesOf } from '@marketplace/core/kinds/feature';
import { ComplaintsStore } from '@marketplace/purchasing/complaints/data-access';
import { CASE_VIEWS } from '@marketplace/entities/case/ui';

/** When a supplier lets you down. */
export const routes = pagesOf(
  {
    domain: 'purchasing/complaints',
    access: 'permission',
    store: ComplaintsStore,
    views: CASE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'complaints-to-suppliers',
      title: 'Complaints to suppliers',
      intro: 'What you raised, and what is still unanswered.',
    },
    {
      page: 'detail',
      name: 'complaint',
      title: 'Complaint',
    },
    {
      page: 'create',
      name: 'file-a-complaint',
      title: 'File a complaint',
      intro: 'Say what happened and what you expect.',
      submit: 'Send the complaint',
      done: 'Sent. We remind you if nobody answers.',
    },
  ],
);
