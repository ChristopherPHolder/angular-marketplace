import { TASK_VIEWS } from '@marketplace/entities/task/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ContentEnrichmentStore } from '@marketplace/catalog-ops/content-enrichment/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** Improving product texts. */
export const routes = pagesOf(
  {
    domain: 'catalog-ops/content-enrichment',
    access: 'permission',
    store: ContentEnrichmentStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'enrichment-jobs',
      title: 'Enrichment jobs',
      intro: 'Work to improve product content.',
      views: TASK_VIEWS,
      all: 'tasks',
    },
    {
      page: 'detail',
      name: 'enrichment-job',
      title: 'Enrichment job',
      views: TASK_VIEWS,
      one: 'task',
      all: 'tasks',
    },
    {
      page: 'ask',
      name: 'request-better-content',
      title: 'Request better content',
      intro: 'Ask for better titles, descriptions or translations.',
      submit: 'Request it',
      done: 'The job is queued.',
      steps: [
        {
          name: 'Request',
          schema: {
            fields: [
              {
                name: 'productNumbersOne',
                label: 'Product numbers, one per line',
                type: 'long-text',
                required: true,
              },
              {
                name: 'needsWork',
                label: 'What needs work?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Title',
                  'Description',
                  'Attributes',
                  'Translation',
                ]),
              },
              { name: 'language', label: 'Language', type: 'text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'content-lift',
      title: 'Content lift',
      intro: 'How sales change after better content.',
      notes: [
        {
          heading: 'Measure it',
          text: 'Compare the same weeks before and after.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'review-suggested-text',
      title: 'Review suggested text',
      intro: 'Check suggestions before buyers see them.',
      submit: 'Save review',
      done: 'Saved. Accepted text goes live.',
      steps: [
        {
          name: 'Review',
          schema: {
            fields: [
              {
                name: 'productNumber',
                label: 'Product number',
                type: 'text',
                required: true,
              },
              {
                name: 'verdict',
                label: 'Verdict',
                type: 'choice',
                required: true,
                options: toOptions(['Accept', 'Edit', 'Reject']),
              },
              { name: 'editedText', label: 'Edited text', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
