import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'home/continue-learning': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'course-progress',
      title: 'Continue learning',
      empty: 'You have started nothing',
      as: 'rows',
      sort: '-seenAt',
      filters: [{ name: 'status', value: 'started' }],
      mine: 'userId',
      whenEmpty: 'say',
    },
  },
  'catalog/course-tip': {
    like: 'records/explorer/record-spotlight',
    options: {
      kind: 'course',
      title: 'A course for you',
      empty: 'No course is offered',
      words: 'summary',
      linkLabel: 'Open a course for you',
      page: 'learning/catalog',
      sort: 'title',
      filters: [{ name: 'status', value: 'published' }],
      whenEmpty: 'say',
    },
  },
  'exercises/question-of-the-day': {
    like: 'records/explorer/record-spotlight',
    options: {
      kind: 'course',
      title: 'Practice today',
      empty: 'Nothing to practise',
      words: 'summary',
      linkLabel: 'Open practice today',
      page: 'learning/exercises',
      sort: '-learners',
      filters: [{ name: 'status', value: 'published' }],
      whenEmpty: 'say',
    },
  },
  'paths/path-progress': {
    like: 'records/explorer/record-progress',
    options: {
      kind: 'course-progress',
      title: 'Path progress',
      empty: 'You have no path yet',
      done: 'finished',
      reached: 'finished',
      open: 'to go',
      whenEmpty: 'say',
    },
  },
  'webinars/next-webinar': {
    like: 'records/explorer/record-countdown',
    options: {
      kind: 'booking',
      title: 'Next webinar',
      empty: 'No webinar is planned',
      when: 'startsAt',
      linkLabel: 'Have a look',
      filters: [{ name: 'status', value: 'confirmed' }],
      link: 'learning/webinars/webinar',
      whenEmpty: 'say',
    },
  },
  'groups/overdue-courses': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'course-progress',
      title: 'Overdue courses',
      empty: 'Nobody is behind',
      as: 'table',
      sort: 'startedAt',
      filters: [{ name: 'status', value: 'started' }],
      link: 'learning/groups/learning-group',
      whenEmpty: 'say',
    },
  },
};
