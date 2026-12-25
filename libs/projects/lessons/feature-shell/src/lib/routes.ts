import { pagesOf } from '@marketplace/core/kinds/feature';
import { LessonsStore } from '@marketplace/projects/lessons/data-access';
import { ARTICLE_VIEWS } from '@marketplace/entities/article/ui';

/** What teams learned, kept for the next one. */
export const routes = pagesOf(
  {
    domain: 'projects/lessons',
    access: 'permission',
    store: LessonsStore,
    views: ARTICLE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'lessons-learned',
      title: 'Lessons learned',
      intro: 'Lessons from finished and running projects.',
    },
    {
      page: 'detail',
      name: 'lesson',
      title: 'Lesson',
    },
    {
      page: 'create',
      name: 'record-a-lesson',
      title: 'Record a lesson',
      intro: 'Write it while the memory is fresh.',
      submit: 'Save the lesson',
      done: 'The lesson is saved.',
    },
    {
      page: 'overview',
      name: 'recurring-themes',
      title: 'Recurring themes',
      intro: 'What keeps coming up across projects.',
      notes: [
        {
          heading: 'Act on it',
          text: 'A lesson noted three times is a process to change, not to note again.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'propose-an-improvement',
      title: 'Propose an improvement',
      intro: 'Turn a lesson into a change to how we work.',
      submit: 'Propose it',
      done: 'Your idea is with the process owners.',
      steps: [
        {
          name: 'Proposal',
          schema: {
            fields: [
              {
                name: 'ideaOneLine',
                label: 'Idea in one line',
                type: 'text',
                required: true,
              },
              {
                name: 'wouldFix',
                label: 'What it would fix',
                type: 'long-text',
                required: true,
              },
              {
                name: 'whoShouldOwn',
                label: 'Who should own it',
                type: 'text',
              },
            ],
          },
        },
      ],
    },
  ],
);
