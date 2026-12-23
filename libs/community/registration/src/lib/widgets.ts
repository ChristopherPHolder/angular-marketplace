// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'forums/latest-threads': () =>
    import('@marketplace/community/forums/widget-latest-threads').then(
      (m) => m.LatestThreadsWidget,
    ),
  'groups/group-card': () =>
    import('@marketplace/community/groups/widget-group-card').then(
      (m) => m.GroupCardWidget,
    ),
  'stories/story-strip': () =>
    import('@marketplace/community/stories/widget-story-strip').then(
      (m) => m.StoryStripWidget,
    ),
  'members/member-card': () =>
    import('@marketplace/community/members/widget-member-card').then(
      (m) => m.MemberCardWidget,
    ),
  'experts/expert-answer': () =>
    import('@marketplace/community/experts/widget-expert-answer').then(
      (m) => m.ExpertAnswerWidget,
    ),
};
