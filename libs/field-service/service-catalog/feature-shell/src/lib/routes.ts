import { pagesOf } from '@marketplace/core/kinds/feature';
import { ServiceCatalogStore } from '@marketplace/field-service/service-catalog/data-access';
import { PLAN_VIEWS } from '@marketplace/entities/plan/ui';

/** What we offer to do, and for how much. */
export const routes = pagesOf(
  {
    domain: 'field-service/service-catalog',
    access: 'signed-in',
    store: ServiceCatalogStore,
    views: PLAN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'service-packages',
      title: 'Service packages',
      intro: 'Packages customers can book.',
    },
    {
      page: 'detail',
      name: 'service-package',
      title: 'Service package',
    },
    {
      page: 'create',
      name: 'create-a-service-package',
      title: 'Create a service package',
      intro: 'Bundle work, parts and time into one offer.',
      submit: 'Create it',
      done: 'The package is saved.',
    },
    {
      page: 'overview',
      name: 'package-sales',
      title: 'Package sales',
      intro: 'Which packages sell.',
      notes: [
        {
          heading: 'Fixed price',
          text: 'Customers book faster when they know the total.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'set-visit-durations',
      title: 'Set visit durations',
      intro: 'How long each kind of job needs.',
      submit: 'Save the times',
      done: 'The durations are saved.',
      steps: [
        {
          name: 'Minutes',
          schema: {
            fields: [
              {
                name: 'installation',
                label: 'Installation',
                type: 'number',
                min: 15,
                max: 600,
              },
              {
                name: 'repair',
                label: 'Repair',
                type: 'number',
                min: 15,
                max: 480,
              },
              {
                name: 'inspection',
                label: 'Inspection',
                type: 'number',
                min: 10,
                max: 240,
              },
            ],
          },
        },
      ],
    },
  ],
);
