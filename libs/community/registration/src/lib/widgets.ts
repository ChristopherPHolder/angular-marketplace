// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'forums/latest-threads': preset('records/explorer/record-list', {
    kind: 'conversation',
    title: 'Latest in the forums',
    empty: 'Nobody has started a thread yet',
    as: 'grid',
    count: 4,
    sort: '-lastMessageAt',
    filters: [],
    link: 'community/forums/thread',
    whenEmpty: 'hide',
  }),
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
