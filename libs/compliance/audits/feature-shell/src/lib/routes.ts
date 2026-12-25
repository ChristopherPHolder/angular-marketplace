import { pagesOf } from '@marketplace/core/kinds/feature';
import { AuditsStore } from '@marketplace/compliance/audits/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Being checked, and being ready for it. */
export const routes = pagesOf(
  {
    domain: 'compliance/audits',
    access: 'permission',
    store: AuditsStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'audits',
      title: 'Audits',
      intro: 'Every audit, planned and done.',
      always: { kind: 'check' },
    },
    {
      page: 'detail',
      name: 'audit',
      title: 'Audit',
    },
    {
      page: 'create',
      name: 'prepare-an-audit',
      title: 'Prepare an audit',
      intro: 'Name what is checked, who prepares it, and by when.',
      submit: 'Set it up',
      done: 'It is on the list.',
    },
  ],
);
