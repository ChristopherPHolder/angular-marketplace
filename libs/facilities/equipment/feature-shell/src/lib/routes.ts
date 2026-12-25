import { pagesOf } from '@marketplace/core/kinds/feature';
import { EquipmentStore } from '@marketplace/facilities/equipment/data-access';
import { ASSET_VIEWS } from '@marketplace/entities/asset/ui';

/** What the buildings run on. */
export const routes = pagesOf(
  {
    domain: 'facilities/equipment',
    access: 'permission',
    store: EquipmentStore,
    views: ASSET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'equipment',
      title: 'Equipment',
      intro: 'Machines and installations, with their places.',
    },
    {
      page: 'detail',
      name: 'equipment-record',
      title: 'Equipment record',
    },
    {
      page: 'create',
      name: 'register-equipment',
      title: 'Register equipment',
      intro: 'Put a new machine on the books.',
      submit: 'Register it',
      done: 'The equipment is registered.',
    },
    {
      page: 'overview',
      name: 'equipment-age',
      title: 'Equipment age',
      intro: 'What is old and due for replacing.',
      notes: [
        {
          heading: 'Plan the big ones',
          text: 'Lifts and boilers take months to replace. Start before they fail.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'transfer-equipment',
      title: 'Transfer equipment',
      intro: 'Move a machine to another room or site.',
      submit: 'Record the move',
      done: 'The new place is recorded.',
      steps: [
        {
          name: 'Move',
          schema: {
            fields: [
              {
                name: 'equipmentTag',
                label: 'Equipment tag',
                type: 'text',
                required: true,
              },
              {
                name: 'newLocation',
                label: 'New location',
                type: 'text',
                required: true,
              },
              { name: 'dayMove', label: 'Day of the move', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
