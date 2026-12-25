import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AdviceStore } from '@marketplace/product/advice/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** Finding what suits somebody. */
export const routes = pagesOf(
  {
    domain: 'product/advice',
    store: AdviceStore,
    views: LISTING_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'ask',
      name: 'find-what-suits-me',
      title: 'Find what suits me',
      intro: 'A few questions about how you live, and we suggest what fits.',
      submit: 'Show my result',
      done: 'We have a suggestion for you.',
      about: 'listing',
      steps: [
        {
          name: 'Your place',
          schema: {
            fields: [
              {
                name: 'whereWillBe',
                label: 'Where will it be used?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'At home',
                  'Outdoors',
                  'At work',
                  'On the way',
                ]),
              },
              {
                name: 'muchRoomHave',
                label: 'How much room do you have?',
                type: 'choice',
                options: toOptions(['Very little', 'Enough', 'Plenty']),
              },
            ],
          },
        },
        {
          name: 'Your habits',
          schema: {
            fields: [
              {
                name: 'oftenWillUse',
                label: 'How often will you use it?',
                type: 'choice',
                required: true,
                options: toOptions(['Every day', 'Every week', 'Now and then']),
              },
              {
                name: 'mattersMost',
                label: 'What matters most?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Price',
                  'Durability',
                  'Looks',
                  'Easy to use',
                ]),
              },
            ],
          },
        },
        {
          name: 'Your budget',
          schema: {
            fields: [
              {
                name: 'wouldSpendMost',
                label: 'What would you spend at most?',
                type: 'number',
                min: 1,
                max: 1000000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'my-result',
      title: 'My result',
      intro: 'What fits your answers, and why.',
      notes: [
        {
          heading: 'How we choose',
          text: 'We weigh your answers against what buyers said after a few months of use. Nobody pays to be suggested.',
        },
        {
          heading: 'Not quite right',
          text: 'Answer again with one thing changed, and see what moves.',
        },
      ],
    },
  ],
);
