import { pagesOf } from '@marketplace/core/kinds/feature';
import { GroupsStore } from '@marketplace/learning/groups/data-access';
import { COURSE_PROGRESS_VIEWS } from '@marketplace/entities/course-progress/ui';

/** Who in a team has learned what. */
export const routes = pagesOf(
  {
    domain: 'learning/groups',
    access: 'permission',
    store: GroupsStore,
    views: COURSE_PROGRESS_VIEWS,
  },
  [
    {
      page: 'own-list',
      name: 'learning-groups',
      title: 'Learning groups',
      intro: 'Teams, what they were asked to learn, and by when.',
      columns: [
        { name: 'group', label: 'Group', type: 'text' },
        { name: 'people', label: 'People', type: 'number' },
        { name: 'courses', label: 'Courses', type: 'number' },
        { name: 'due', label: 'Due', type: 'date' },
      ],
    },
    {
      page: 'detail',
      name: 'learning-group',
      title: 'Learning group',
    },
    {
      page: 'ask',
      name: 'assign-a-course',
      title: 'Assign a course',
      intro: 'Pick the course, the people and the last day.',
      submit: 'Assign it',
      done: 'It is assigned. They get a message with the date.',
      about: 'user',
      steps: [
        {
          name: 'Who',
          schema: {
            fields: [
              {
                name: 'groupPerson',
                label: 'Group or person',
                type: 'text',
                required: true,
              },
              { name: 'course', label: 'Course', type: 'text', required: true },
            ],
          },
        },
        {
          name: 'Until',
          schema: {
            fields: [
              {
                name: 'lastDay',
                label: 'Last day',
                type: 'date',
                required: true,
              },
              {
                name: 'remindThemWeek',
                label: 'Remind them a week before',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
