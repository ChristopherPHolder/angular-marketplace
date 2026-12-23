// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/live-now': () =>
    import('@marketplace/live/home/widget-live-now').then(
      (m) => m.LiveNowWidget,
    ),
  'shows/next-show': () =>
    import('@marketplace/live/shows/widget-next-show').then(
      (m) => m.NextShowWidget,
    ),
  'replays/best-moments': preset('records/explorer/record-list', {
    kind: 'live-show',
    title: 'Best moments',
    empty: 'No replay yet',
    as: 'grid',
    sort: '-viewers',
    filters: [{ name: 'status', value: 'ended' }],
    link: 'live/replays/replay',
    whenEmpty: 'hide',
  }),
  'audience/live-vote': preset('records/explorer/record-list', {
    kind: 'question',
    title: 'Questions from the audience',
    empty: 'Nobody has asked yet',
    as: 'rows',
    sort: '-helpful',
    filters: [{ name: 'status', value: 'open' }],
    whenEmpty: 'hide',
  }),
  'results/show-sales': preset('records/explorer/record-breakdown', {
    kind: 'metric',
    title: 'Show sales',
    empty: 'Nothing was sold',
    by: 'group',
    sum: 'value',
    partLabel: 'Group',
    valueLabel: 'Sales',
    whenEmpty: 'say',
  }),
};
