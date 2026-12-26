import { describeKind } from '@marketplace/core/kinds/util';
import { cleanBlocks, wordsOfBlocks } from '@marketplace/core/editor/util';
import type { Guide } from './guide';
import { GUIDE_KIND_OPTIONS, GUIDE_STATUSES } from './guide-options';

/** Everything the shared views, pages, stores and sources know about guides. */
export const GUIDE_KIND = describeKind<Guide>({
  name: 'guide',
  plural: 'guides',
  label: 'Guide',
  labelMany: 'Guides',
  icon: 'file',
  title: 'title',
  sort: '-publishedAt',
  search: ['title', 'summary', 'topic', 'tags', 'authorName'],
  statuses: GUIDE_STATUSES,
  filterValues: ({ topic, moreTopics = [] }) => ({
    topic: [topic, ...moreTopics],
  }),
  look: {
    image: 'cover',
    subtitle: 'topic',
    facts: ['kind', 'minutes', 'authorName'],
    special: { when: 'startsAt', facts: ['startsAt', 'place'] },
    text: 'summary',
    words: { name: 'summary' },
    highlighted: ['startsAt', 'place'],
    usual: 'published',
  },
  home: 'discovery/guides/guide',
  fields: [
    { name: 'title', label: 'Title', kind: 'text' },
    { name: 'summary', label: 'In short', kind: 'long-text' },
    {
      name: 'sections',
      label: 'Text',
      kind: 'items',
      fields: [
        { name: 'heading', label: 'Heading', kind: 'text' },
        { name: 'text', label: 'Text', kind: 'long-text' },
      ],
    },
    {
      name: 'body',
      label: 'Content',
      kind: 'format',
      optional: true,
      read: (value: unknown) =>
        Array.isArray(value) ? cleanBlocks(value) : undefined,
      words: wordsOfBlocks,
    },
    { name: 'cover', label: 'Cover picture', kind: 'picture', optional: true },
    {
      name: 'topic',
      label: 'Topic',
      kind: 'text',
      asks: 'never',
      start: 'other',
    },
    {
      name: 'moreTopics',
      label: 'Other topics',
      kind: 'list',
      optional: true,
      asks: 'never',
    },
    {
      name: 'tags',
      label: 'Tags',
      kind: 'list',
      optional: true,
      asks: 'never',
    },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: GUIDE_KIND_OPTIONS,
      isInternal: true,
    },
    { name: 'authorName', label: 'Written by', kind: 'text' },
    { name: 'minutes', label: 'Reading time', kind: 'number', unit: 'minute' },
    { name: 'startsAt', label: 'Starts', kind: 'date', optional: true },
    { name: 'place', label: 'Place', kind: 'text', optional: true },
    {
      name: 'views',
      label: 'Views',
      kind: 'number',
      system: true,
      isInternal: true,
    },
    {
      name: 'publishedAt',
      label: 'Published',
      kind: 'date',
      optional: true,
      system: true,
    },
  ],
});
