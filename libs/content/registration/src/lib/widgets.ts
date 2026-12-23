// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/waiting-for-me': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Waiting for me',
    empty: 'Nothing waits for you',
    as: 'grid',
    filters: [{ name: 'status', value: 'open' }],
    whenEmpty: 'say',
  }),
  'forms/form-answers-today': preset('records/explorer/record-list', {
    kind: 'form-answer',
    title: 'Latest answers',
    empty: 'No answers yet',
    as: 'grid',
    sort: '-sentAt',
    filters: [],
    whenEmpty: 'say',
  }),
  'media/media-picker': () =>
    import('@marketplace/content/media/widget-media-picker').then(
      (m) => m.MediaPickerWidget,
    ),
  'social-posts/next-posts': preset('records/explorer/record-list', {
    kind: 'article',
    title: 'Next to post',
    empty: 'Nothing is scheduled',
    as: 'grid',
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'scheduled' }],
    whenEmpty: 'say',
  }),
  'calendar/published-this-week': preset('records/explorer/record-list', {
    kind: 'article',
    title: 'Just published',
    empty: 'Nothing went out lately',
    as: 'grid',
    sort: '-publishedAt',
    filters: [{ name: 'status', value: 'published' }],
    whenEmpty: 'say',
  }),
  'approvals/content-to-approve': () =>
    import('@marketplace/content/approvals/widget-content-to-approve').then(
      (m) => m.ContentToApproveWidget,
    ),
  'search-engines/search-engine-score': () =>
    import(
      '@marketplace/content/search-engines/widget-search-engine-score'
    ).then((m) => m.SearchEngineScoreWidget),
};
