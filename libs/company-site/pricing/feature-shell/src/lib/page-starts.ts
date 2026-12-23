import { PageStart } from '@marketplace/core/layout/util';
import { storyOf } from '@marketplace/company-site/parts/util';

const story = storyOf({
  opening: {
    heading: 'What it costs, all of it',
    text: 'No price on request, and nothing that only shows up on the bill.',
  },
  main: ['pricing/plans'],
});

/** The plans, and what people ask before they choose one. */
export const PRICING: PageStart = {
  ...story,
  slots: {
    ...story.slots,
    main: [
      ...(story.slots?.['main'] ?? []),
      {
        arrange: 'stack',
        widgets: [
          {
            widget: 'blocks/text/questions-and-answers-block',
            options: {
              title: 'Before you choose',
              questions: [
                {
                  question: 'What do buyers pay?',
                  answer:
                    'The price that stands there, and shipping. Our part comes from the seller.',
                },
                {
                  question: 'Can I change my plan later?',
                  answer:
                    'Every month, in both directions. Whoever paid for a year gets back what is left of it.',
                },
                {
                  question: 'What if something doesn’t sell?',
                  answer:
                    'Then you pay nothing for it. We only take a part of what somebody bought.',
                },
                {
                  question: 'And when something comes back?',
                  answer:
                    'You get our percentage back. The amount for every sale stays, because the bank keeps it too.',
                },
                {
                  question: 'Do prices go up?',
                  answer:
                    'We say so three months before, and you can leave at any time until then.',
                },
              ],
            },
          },
        ],
      },
    ],
  },
};
