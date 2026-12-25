import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SlaStore } from '@marketplace/helpdesk/sla/data-access';
import { POLICY_VIEWS } from '@marketplace/entities/policy/ui';

/** How quickly customers hear from us. */
export const routes = pagesOf(
  {
    domain: 'helpdesk/sla',
    access: 'permission',
    store: SlaStore,
    views: POLICY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'service-promises',
      title: 'Service promises',
      intro: 'The promises we make, by urgency.',
    },
    {
      page: 'detail',
      name: 'service-promise',
      title: 'Service promise',
    },
    {
      page: 'create',
      name: 'define-a-service-promise',
      title: 'Define a service promise',
      intro: 'Say how soon a ticket is answered and solved.',
      submit: 'Save the promise',
      done: 'The promise is in force.',
    },
    {
      page: 'overview',
      name: 'promise-attainment',
      title: 'Promise attainment',
      intro: 'How often we kept our word.',
      notes: [
        {
          heading: 'Near misses',
          text: 'A promise kept with minutes to spare is a warning. Watch those as well.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'set-business-hours',
      title: 'Set business hours',
      intro: 'The clock of a promise runs only while the desk is open.',
      submit: 'Save the hours',
      done: 'The hours are saved.',
      steps: [
        {
          name: 'Hours',
          schema: {
            fields: [
              { name: 'opens', label: 'Opens at', type: 'time' },
              { name: 'closes', label: 'Closes at', type: 'time' },
              {
                name: 'openSaturdays',
                label: 'Open on Saturdays',
                type: 'yes-no',
              },
              {
                name: 'holidaysWeFollow',
                label: 'Holidays we follow',
                type: 'choice',
                options: toOptions(['National', 'Regional', 'None']),
              },
            ],
          },
        },
      ],
    },
  ],
);
