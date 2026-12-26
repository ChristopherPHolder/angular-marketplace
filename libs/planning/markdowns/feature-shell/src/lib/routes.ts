import { pagesOf } from '@marketplace/core/kinds/feature';
import { MarkdownsStore } from '@marketplace/planning/markdowns/data-access';
import { PRICE_LIST_VIEWS } from '@marketplace/entities/price-list/ui';

/** Lowering prices so old stock sells. */
export const routes = pagesOf(
  {
    domain: 'planning/markdowns',
    access: 'permission',
    store: MarkdownsStore,
    views: PRICE_LIST_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'markdown-plans',
      title: 'Markdown plans',
      intro: 'Planned and running price cuts.',
    },
    {
      page: 'detail',
      name: 'markdown-plan',
      title: 'Markdown plan',
    },
    {
      page: 'create',
      name: 'plan-a-markdown',
      title: 'Plan a markdown',
      intro: 'Choose the goods and the depth of the cut.',
      submit: 'Save the plan',
      done: 'The markdown is planned.',
    },
    {
      page: 'overview',
      name: 'sell-through',
      title: 'Sell-through',
      intro: 'How much of what we bought has sold.',
      notes: [
        {
          heading: 'Early and small',
          text: 'A small cut in time often beats a deep one at the end.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'approve-a-markdown',
      title: 'Approve a markdown',
      intro: 'Check the margin before prices change.',
      submit: 'Approve it',
      done: 'The new prices go live on the date.',
      steps: [
        {
          name: 'Approval',
          schema: {
            fields: [
              {
                name: 'markdownPlanName',
                label: 'Markdown plan name',
                type: 'text',
                required: true,
              },
              {
                name: 'goesLive',
                label: 'Goes live',
                type: 'date',
                required: true,
              },
              {
                name: 'remarksShops',
                label: 'Remarks for the shops',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
