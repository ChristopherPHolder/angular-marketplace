import { pagesOf } from '@marketplace/core/kinds/feature';
import { InstallationJobsStore } from '@marketplace/field-service/installation-jobs/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Setting things up at the customer. */
export const routes = pagesOf(
  {
    domain: 'field-service/installation-jobs',
    access: 'signed-in',
    store: InstallationJobsStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'installations',
      title: 'Installations',
      intro: 'Installation jobs and their state.',
    },
    {
      page: 'detail',
      name: 'installation-job',
      title: 'Installation job',
    },
    {
      page: 'create',
      name: 'plan-an-installation',
      title: 'Plan an installation',
      intro: 'List the work and the date.',
      submit: 'Plan it',
      done: 'The installation is planned.',
    },
    {
      page: 'overview',
      name: 'first-time-fix-rate',
      title: 'First-time fix rate',
      intro: 'Jobs finished in one visit.',
      notes: [
        {
          heading: 'Right parts',
          text: 'Most second visits are for something left in the warehouse.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'sign-off-an-installation',
      title: 'Sign off an installation',
      intro: 'The customer confirms that it works.',
      submit: 'Sign off',
      done: 'The job is signed off.',
      about: 'order',
      steps: [
        {
          name: 'Sign-off',
          schema: {
            fields: [
              {
                name: 'jobNumber',
                label: 'Job number',
                type: 'text',
                required: true,
              },
              {
                name: 'nameCustomer',
                label: 'Name of the customer',
                type: 'text',
                required: true,
              },
              {
                name: 'worksAsAgreed',
                label: 'Works as agreed',
                type: 'yes-no',
                required: true,
              },
              { name: 'remarks', label: 'Remarks', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
