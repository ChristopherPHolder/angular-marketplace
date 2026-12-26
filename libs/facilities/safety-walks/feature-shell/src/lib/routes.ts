import { pagesOf } from '@marketplace/core/kinds/feature';
import { SafetyWalksStore } from '@marketplace/facilities/safety-walks/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Walking through and writing down hazards. */
export const routes = pagesOf(
  {
    domain: 'facilities/safety-walks',
    access: 'permission',
    store: SafetyWalksStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'safety-inspections',
      title: 'Safety inspections',
      intro: 'Rounds planned and finished.',
    },
    {
      page: 'detail',
      name: 'safety-inspection',
      title: 'Safety inspection',
    },
    {
      page: 'ask',
      name: 'run-a-safety-inspection',
      title: 'Run a safety inspection',
      intro: 'Tick through the checks on your way round.',
      submit: 'Finish the round',
      done: 'The inspection is saved.',
      steps: [
        {
          name: 'Round',
          schema: {
            fields: [
              {
                name: 'building',
                label: 'Building',
                type: 'text',
                required: true,
              },
              {
                name: 'fireExitsAre',
                label: 'Fire exits are clear',
                type: 'yes-no',
              },
              {
                name: 'extinguishersAreDate',
                label: 'Extinguishers are in date',
                type: 'yes-no',
              },
              { name: 'findings', label: 'Findings', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'findings-overview',
      title: 'Findings overview',
      intro: 'Open findings by building.',
      notes: [
        {
          heading: 'Photo helps',
          text: 'A picture shows the next person exactly where to look.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'close-a-finding',
      title: 'Close a finding',
      intro: 'Confirm that a hazard has been removed.',
      submit: 'Close it',
      done: 'The finding is closed.',
      steps: [
        {
          name: 'Closure',
          schema: {
            fields: [
              {
                name: 'findingNumber',
                label: 'Finding number',
                type: 'text',
                required: true,
              },
              {
                name: 'wasDone',
                label: 'What was done',
                type: 'long-text',
                required: true,
              },
              {
                name: 'checkedSite',
                label: 'Checked on site',
                type: 'yes-no',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
