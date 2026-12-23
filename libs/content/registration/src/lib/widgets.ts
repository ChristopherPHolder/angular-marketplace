// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/waiting-for-me': () =>
    import('@marketplace/content/home/widget-waiting-for-me').then(
      (m) => m.WaitingForMeWidget,
    ),
  'forms/form-answers-today': () =>
    import('@marketplace/content/forms/widget-form-answers-today').then(
      (m) => m.FormAnswersTodayWidget,
    ),
  'media/media-picker': () =>
    import('@marketplace/content/media/widget-media-picker').then(
      (m) => m.MediaPickerWidget,
    ),
  'social-posts/next-posts': () =>
    import('@marketplace/content/social-posts/widget-next-posts').then(
      (m) => m.NextPostsWidget,
    ),
  'calendar/published-this-week': () =>
    import('@marketplace/content/calendar/widget-published-this-week').then(
      (m) => m.PublishedThisWeekWidget,
    ),
  'approvals/content-to-approve': () =>
    import('@marketplace/content/approvals/widget-content-to-approve').then(
      (m) => m.ContentToApproveWidget,
    ),
  'search-engines/search-engine-score': () =>
    import(
      '@marketplace/content/search-engines/widget-search-engine-score'
    ).then((m) => m.SearchEngineScoreWidget),
};
