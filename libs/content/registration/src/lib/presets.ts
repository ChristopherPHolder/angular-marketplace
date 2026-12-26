import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'home/waiting-for-me': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'task',
      title: 'Waiting for me',
      empty: 'Nothing waits for you',
      as: 'grid',
      filters: [{ name: 'status', value: 'open' }],
      whenEmpty: 'say',
    },
  },
  'forms/form-answers-today': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'form-answer',
      title: 'Latest answers',
      empty: 'No answers yet',
      as: 'grid',
      sort: '-sentAt',
      whenEmpty: 'say',
    },
  },
  'social-posts/next-posts': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'article',
      title: 'Next to post',
      empty: 'Nothing is scheduled',
      as: 'grid',
      sort: '-updatedAt',
      filters: [{ name: 'status', value: 'scheduled' }],
      whenEmpty: 'say',
    },
  },
  'calendar/published-this-week': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'article',
      title: 'Just published',
      empty: 'Nothing went out lately',
      as: 'grid',
      sort: '-publishedAt',
      filters: [{ name: 'status', value: 'published' }],
      whenEmpty: 'say',
    },
  },
  'approvals/content-to-approve': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'task',
      title: 'To approve',
      empty: 'Nothing waits for approval',
      as: 'grid',
      filters: [{ name: 'status', value: 'waiting' }],
      whenEmpty: 'say',
    },
  },
  'search-engines/search-engine-score': {
    like: 'blocks/numbers/score',
    options: {
      title: 'Search engine score',
      parts: [
        { name: 'Titles', share: 85, text: 'Most are short and clear' },
        { name: 'Descriptions', share: 60, text: 'Some are missing' },
        { name: 'Pictures', share: 75, text: 'Most have a description' },
        { name: 'Links', share: 80, text: 'Few lead nowhere' },
      ],
    },
  },
};
