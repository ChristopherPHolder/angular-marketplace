import { pagesOf } from '@marketplace/core/kinds/feature';
import { ContentTargetingStore } from '@marketplace/personalization/content-targeting/data-access';
import { ARTICLE_VIEWS } from '@marketplace/entities/article/ui';

/** Articles and blocks chosen for an audience. */
export const routes = pagesOf(
  {
    domain: 'personalization/content-targeting',
    access: 'permission',
    store: ContentTargetingStore,
    views: ARTICLE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'targeted-content',
      title: 'Targeted content',
      intro: 'Content written for certain visitors.',
    },
    {
      page: 'detail',
      name: 'content-variant',
      title: 'Content variant',
    },
    {
      page: 'ask',
      name: 'target-a-content-block',
      title: 'Target a content block',
      intro: 'Show another story to those it fits.',
      submit: 'Target it',
      done: 'The variant is live for that audience.',
      steps: [
        {
          name: 'Block',
          schema: {
            fields: [
              { name: 'page', label: 'Page', type: 'text', required: true },
              {
                name: 'audience',
                label: 'Audience',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Variant',
          schema: {
            fields: [
              {
                name: 'headline',
                label: 'Headline',
                type: 'text',
                required: true,
              },
              { name: 'text', label: 'Text', type: 'long-text' },
              { name: 'showFrom', label: 'Show from', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'variant-reach',
      title: 'Variant reach',
      intro: 'Who saw which version and what they did.',
    },
    {
      page: 'ask',
      name: 'set-a-fallback',
      title: 'Set a fallback',
      intro: 'Nobody should get an empty space.',
      submit: 'Save the fallback',
      done: 'Visitors who fit no audience see this.',
      steps: [
        {
          name: 'Fallback',
          schema: {
            fields: [
              { name: 'page', label: 'Page', type: 'text', required: true },
              { name: 'block', label: 'Block', type: 'text', required: true },
              {
                name: 'defaultText',
                label: 'Default text',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
