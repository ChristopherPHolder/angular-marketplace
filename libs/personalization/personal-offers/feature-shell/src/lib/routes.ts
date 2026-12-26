import { pagesOf } from '@marketplace/core/kinds/feature';
import { PersonalOffersStore } from '@marketplace/personalization/personal-offers/data-access';
import { PROMOTION_VIEWS } from '@marketplace/entities/promotion/ui';

/** Offers made for one audience. */
export const routes = pagesOf(
  {
    domain: 'personalization/personal-offers',
    access: 'permission',
    store: PersonalOffersStore,
    views: PROMOTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'personal-offers',
      title: 'Personal offers',
      intro: 'Offers running and planned.',
    },
    {
      page: 'detail',
      name: 'personal-offer',
      title: 'Personal offer',
    },
    {
      page: 'create',
      name: 'create-a-personal-offer',
      title: 'Create a personal offer',
      intro: 'A good reason to come back, for those it fits.',
      submit: 'Create it',
      done: 'The offer is saved.',
    },
    {
      page: 'overview',
      name: 'offer-redemption',
      title: 'Offer redemption',
      intro: 'Who used an offer and what it brought.',
    },
    {
      page: 'ask',
      name: 'cap-offer-spend',
      title: 'Cap offer spend',
      intro: 'No discount without a ceiling.',
      submit: 'Set the cap',
      done: 'The offer stops when the cap is reached.',
      steps: [
        {
          name: 'Cap',
          schema: {
            fields: [
              {
                name: 'offerCode',
                label: 'Offer code',
                type: 'text',
                required: true,
              },
              {
                name: 'highestTotalEuro',
                label: 'Highest total in euro',
                type: 'number',
                required: true,
                min: 1,
                max: 10000000,
              },
              {
                name: 'usesPerPerson',
                label: 'Uses per person',
                type: 'number',
                min: 1,
                max: 100,
              },
            ],
          },
        },
      ],
    },
  ],
);
