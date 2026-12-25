import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'forums/latest-threads': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'conversation',
      title: 'Latest in the forums',
      empty: 'Nobody has started a thread yet',
      as: 'grid',
      count: 4,
      sort: '-lastMessageAt',
      link: 'community/forums/thread',
      whenEmpty: 'hide',
    },
  },
  'groups/group-card': {
    like: 'records/explorer/record-spotlight',
    options: {
      kind: 'user',
      title: 'New in the group',
      empty: 'Nobody has joined yet',
      words: 'about',
      picture: 'picture',
      linkLabel: 'See all groups',
      page: 'community/groups',
      sort: '-joinedAt',
      filters: [{ name: 'status', value: 'active' }],
      whenEmpty: 'hide',
    },
  },
  'members/member-card': {
    like: 'records/explorer/record-spotlight',
    options: {
      kind: 'user',
      title: 'Meet a member',
      empty: 'There are no members yet',
      words: 'about',
      small: 'city',
      picture: 'picture',
      linkLabel: 'See the profile',
      sort: 'name',
      filters: [{ name: 'status', value: 'active' }],
      link: 'community/members',
      whenEmpty: 'hide',
    },
  },
  'experts/expert-answer': {
    like: 'records/explorer/record-spotlight',
    options: {
      kind: 'question',
      title: 'An expert answers',
      empty: 'No question has been answered yet',
      words: 'answer',
      small: 'answeredByName',
      linkLabel: 'Ask your own',
      page: 'community/experts/ask-an-expert',
      sort: '-askedAt',
      filters: [{ name: 'status', value: 'answered' }],
      whenEmpty: 'hide',
    },
  },
};
