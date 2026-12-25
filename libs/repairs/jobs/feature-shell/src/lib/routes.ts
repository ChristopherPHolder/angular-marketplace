import { pagesOf } from '@marketplace/core/kinds/feature';
import { JobsStore } from '@marketplace/repairs/jobs/data-access';
import { REPAIR_VIEWS } from '@marketplace/entities/repair/ui';

/** Repairs from start to end. */
export const routes = pagesOf(
  {
    domain: 'repairs/jobs',
    access: 'permission',
    store: JobsStore,
    views: REPAIR_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'repairs',
      title: 'Repairs',
      intro: 'Every job with its promised date.',
    },
    {
      page: 'detail',
      name: 'repair',
      title: 'Repair',
    },
    {
      page: 'change',
      name: 'work-on-a-repair',
      title: 'Work on a repair',
      intro: 'Write down what you found and what it takes.',
      submit: 'Save the work',
      done: 'The job is updated.',
    },
  ],
);
