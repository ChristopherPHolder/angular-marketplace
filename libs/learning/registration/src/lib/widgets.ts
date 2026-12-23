// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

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
  'groups/overdue-courses': () =>
    import('@marketplace/learning/groups/widget-overdue-courses').then(
      (m) => m.OverdueCoursesWidget,
    ),
};
