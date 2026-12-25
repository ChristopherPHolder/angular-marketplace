import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TerritoryRulesStore } from '@marketplace/wholesale/territory-rules/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** Who may sell where. */
export const routes = pagesOf(
  {
    domain: 'wholesale/territory-rules',
    access: 'permission',
    store: TerritoryRulesStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'dealer-territories',
      title: 'Dealer territories',
      intro: 'Regions that are promised to a dealer.',
    },
    {
      page: 'detail',
      name: 'dealer-territory',
      title: 'Dealer territory',
    },
    {
      page: 'ask',
      name: 'grant-a-territory',
      title: 'Grant a territory',
      intro: 'An exclusive region is a promise, so write down its limits.',
      submit: 'Grant it',
      done: 'The territory is granted and recorded.',
      steps: [
        {
          name: 'Territory',
          schema: {
            fields: [
              {
                name: 'dealerNumber',
                label: 'Dealer number',
                type: 'text',
                required: true,
              },
              {
                name: 'postalCodeRanges',
                label: 'Postal code ranges',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Terms',
          schema: {
            fields: [
              {
                name: 'exclusivity',
                label: 'Exclusivity',
                type: 'choice',
                required: true,
                options: toOptions(['Exclusive', 'Preferred', 'Shared']),
              },
              { name: 'ends', label: 'Ends on', type: 'date' },
              {
                name: 'yearlySalesNeeded',
                label: 'Yearly sales needed to keep it in euro',
                type: 'number',
                min: 0,
                max: 10000000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'territory-overlap',
      title: 'Territory overlap',
      intro: 'Where two dealers claim the same customers, and where nobody is.',
    },
    {
      page: 'ask',
      name: 'request-an-exclusive-area',
      title: 'Request an exclusive area',
      intro: 'Ask to be the only dealer in your region.',
      submit: 'Send the request',
      done: 'Your request is filed. We check for overlaps first.',
      steps: [
        {
          name: 'Area',
          schema: {
            fields: [
              {
                name: 'regionWant',
                label: 'The region you want',
                type: 'text',
                required: true,
              },
              { name: 'postalCodes', label: 'Postal codes', type: 'long-text' },
            ],
          },
        },
        {
          name: 'Your case',
          schema: {
            fields: [
              {
                name: 'whyShouldHave',
                label: 'Why you should have it',
                type: 'long-text',
                required: true,
              },
              {
                name: 'plannedInvestmentEuro',
                label: 'Planned investment in euro',
                type: 'number',
                min: 0,
                max: 1000000,
              },
            ],
          },
        },
      ],
    },
  ],
);
