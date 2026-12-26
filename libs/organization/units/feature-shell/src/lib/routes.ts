import { pagesOf } from '@marketplace/core/kinds/feature';
import { UnitsStore } from '@marketplace/organization/units/data-access';
import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';

/** The parts of a company that buy. */
export const routes = pagesOf(
  {
    domain: 'organization/units',
    access: 'signed-in',
    store: UnitsStore,
    views: COMPANY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'business-units',
      title: 'Business units',
      intro: 'Every unit, its manager and its address.',
    },
    {
      page: 'detail',
      name: 'business-unit',
      title: 'Business unit',
    },
    {
      page: 'ask',
      name: 'add-a-business-unit',
      title: 'Add a business unit',
      intro: 'Create a department, site or cost centre.',
      submit: 'Add the unit',
      done: 'The unit is added to the chart.',
      steps: [
        {
          name: 'Unit',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              { name: 'belongsUnder', label: 'Belongs under', type: 'text' },
              { name: 'costCentre', label: 'Cost centre', type: 'text' },
              {
                name: 'headUnit',
                label: 'Head of unit',
                type: 'text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'organization-chart',
      title: 'Organization chart',
      intro: 'How the units sit under each other.',
      notes: [
        {
          heading: 'Keep it simple',
          text: 'Follow how money is approved, not the printed chart.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'move-a-unit',
      title: 'Move a unit',
      intro: 'Place a unit under a different parent.',
      submit: 'Move it',
      done: 'Moved. Approval paths follow the new place.',
      steps: [
        {
          name: 'Move',
          schema: {
            fields: [
              { name: 'unit', label: 'Unit', type: 'text', required: true },
              {
                name: 'newParent',
                label: 'New parent',
                type: 'text',
                required: true,
              },
              {
                name: 'effectiveFrom',
                label: 'Effective from',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
