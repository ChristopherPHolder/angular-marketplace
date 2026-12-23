// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/live-now': () =>
    import('@marketplace/live/home/widget-live-now').then(
      (m) => m.LiveNowWidget,
    ),
  'shows/next-show': () =>
    import('@marketplace/live/shows/widget-next-show').then(
      (m) => m.NextShowWidget,
    ),
  'replays/best-moments': () =>
    import('@marketplace/live/replays/widget-best-moments').then(
      (m) => m.BestMomentsWidget,
    ),
  'audience/live-vote': () =>
    import('@marketplace/live/audience/widget-live-vote').then(
      (m) => m.LiveVoteWidget,
    ),
  'results/show-sales': () =>
    import('@marketplace/live/results/widget-show-sales').then(
      (m) => m.ShowSalesWidget,
    ),
};
