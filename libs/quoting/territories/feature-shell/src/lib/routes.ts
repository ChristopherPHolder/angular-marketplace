import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TerritoriesStore } from '@marketplace/quoting/territories/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** Who looks after which customers. */
export const routes = pagesOf(
  {
    domain: 'quoting/territories',
    access: 'permission',
    store: TerritoriesStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'sales-territories',
      title: 'Sales territories',
      intro: 'Accounts grouped by owner.',
      views: COMPANY_VIEWS,
      all: 'companies',
    },
    {
      page: 'detail',
      name: 'sales-territory',
      title: 'Sales territory',
    },
    {
      page: 'ask',
      name: 'draw-a-territory',
      title: 'Draw a territory',
      intro: 'Decide what one person covers.',
      submit: 'Save the territory',
      done: 'The territory is saved.',
      about: 'user',
      steps: [
        {
          name: 'Territory',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              { name: 'owner', label: 'Owner', type: 'text', required: true },
              {
                name: 'coveredBy',
                label: 'Covered by',
                type: 'choice',
                options: toOptions(['Region', 'Industry', 'Account size']),
              },
              { name: 'description', label: 'Description', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'territory-balance',
      title: 'Territory balance',
      intro: 'Whether workload and value are shared fairly.',
      notes: [
        {
          heading: 'Too many accounts',
          text: 'A territory too big leaves customers unheard.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'reassign-accounts',
      title: 'Reassign accounts',
      intro: 'Pass accounts from one person to another.',
      submit: 'Move the accounts',
      done: 'Moved. New owners are told.',
      about: 'user',
      steps: [
        {
          name: 'Move',
          schema: {
            fields: [
              { name: 'from', label: 'From', type: 'text', required: true },
              { name: 'to', label: 'To', type: 'text', required: true },
              {
                name: 'accountsOnePer',
                label: 'Accounts, one per line',
                type: 'long-text',
                required: true,
              },
              {
                name: 'fromWhichDay',
                label: 'From which day?',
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
