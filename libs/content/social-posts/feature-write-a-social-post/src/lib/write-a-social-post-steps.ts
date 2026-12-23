import { FormStep } from '@marketplace/core/forms/util';
import {
  ARTICLE_KIND_OPTIONS,
  ARTICLE_STAGE_OPTIONS,
} from '@marketplace/entities/article/model';

/** What “Write a social post” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'slug', label: 'Address', type: 'text', required: true },
        {
          name: 'summary',
          label: 'In short',
          type: 'long-text',
          required: true,
        },
        { name: 'topic', label: 'Topic', type: 'text', required: true },
        { name: 'language', label: 'Language', type: 'text', required: true },
        { name: 'customerName', label: 'Customer', type: 'text' },
        {
          name: 'searchTitle',
          label: 'Title for search engines',
          type: 'text',
        },
        {
          name: 'searchDescription',
          label: 'Description for search engines',
          type: 'text',
        },
        { name: 'keyword', label: 'What people search for', type: 'text' },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: [...ARTICLE_KIND_OPTIONS],
        },
        { name: 'tags', label: 'Tags', type: 'text' },
        {
          name: 'stage',
          label: 'Stage',
          type: 'choice',
          options: [...ARTICLE_STAGE_OPTIONS],
        },
        {
          name: 'unlisted',
          label: 'Hidden from search engines',
          type: 'yes-no',
        },
        { name: 'publishAt', label: 'Goes online', type: 'date' },
      ],
    },
  },
];
