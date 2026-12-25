import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { FeesRulesStore } from '@marketplace/rules-engine/fees-rules/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** Extra charges, and who is spared them. */
export const routes = pagesOf(
  {
    domain: 'rules-engine/fees-rules',
    access: 'permission',
    store: FeesRulesStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'surcharge-rules',
      title: 'Surcharge rules',
      intro: 'Fees added to a sale, and when.',
    },
    {
      page: 'detail',
      name: 'surcharge-rule',
      title: 'Surcharge rule',
    },
    {
      page: 'ask',
      name: 'add-a-surcharge',
      title: 'Add a surcharge',
      intro: 'Charge for what costs more to serve.',
      submit: 'Add it',
      done: 'The surcharge is drafted for approval.',
      steps: [
        {
          name: 'Fee',
          schema: {
            fields: [
              {
                name: 'nameShownBuyer',
                label: 'Name shown to the buyer',
                type: 'text',
                required: true,
              },
              {
                name: 'kind',
                label: 'Kind',
                type: 'choice',
                required: true,
                options: toOptions(['Fixed amount', 'Percentage']),
              },
              {
                name: 'value',
                label: 'Value',
                type: 'number',
                required: true,
                min: 0,
                max: 1000,
              },
            ],
          },
        },
        {
          name: 'When',
          schema: {
            fields: [
              {
                name: 'applies',
                label: 'Applies to',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Heavy goods',
                  'Remote places',
                  'Express orders',
                  'Small baskets',
                ]),
              },
              { name: 'from', label: 'From', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'surcharge-income',
      title: 'Surcharge income',
      intro: 'What the surcharges brought, and what buyers abandoned.',
    },
    {
      page: 'ask',
      name: 'exempt-a-group',
      title: 'Exempt a group',
      intro: 'Spare somebody a fee, with a date it ends.',
      submit: 'Exempt them',
      done: 'The group no longer pays this fee.',
      steps: [
        {
          name: 'Exemption',
          schema: {
            fields: [
              {
                name: 'surcharge',
                label: 'Surcharge',
                type: 'text',
                required: true,
              },
              {
                name: 'group',
                label: 'Group',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Business accounts',
                  'Loyalty members',
                  'Charities',
                  'Staff',
                ]),
              },
            ],
          },
        },
        {
          name: 'Term',
          schema: {
            fields: [
              { name: 'until', label: 'Until', type: 'date' },
              { name: 'why', label: 'Why', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
