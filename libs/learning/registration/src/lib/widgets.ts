// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/continue-learning': () =>
    import('@marketplace/learning/home/widget-continue-learning').then(
      (m) => m.ContinueLearningWidget,
    ),
  'catalog/course-tip': () =>
    import('@marketplace/learning/catalog/widget-course-tip').then(
      (m) => m.CourseTipWidget,
    ),
  'exercises/question-of-the-day': () =>
    import('@marketplace/learning/exercises/widget-question-of-the-day').then(
      (m) => m.QuestionOfTheDayWidget,
    ),
  'paths/path-progress': () =>
    import('@marketplace/learning/paths/widget-path-progress').then(
      (m) => m.PathProgressWidget,
    ),
  'webinars/next-webinar': () =>
    import('@marketplace/learning/webinars/widget-next-webinar').then(
      (m) => m.NextWebinarWidget,
    ),
  'groups/overdue-courses': preset('records/explorer/record-list', {
    kind: 'course-progress',
    title: 'Overdue courses',
    empty: 'Nobody is behind',
    as: 'table',
    sort: 'startedAt',
    filters: [{ name: 'status', value: 'started' }],
    link: 'learning/groups/learning-group',
    whenEmpty: 'say',
  }),
};
