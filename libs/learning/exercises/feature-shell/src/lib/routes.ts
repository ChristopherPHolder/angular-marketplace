import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ExercisesStore } from '@marketplace/learning/exercises/data-access';
import { COURSE_PROGRESS_VIEWS } from '@marketplace/entities/course-progress/ui';

/** Trying what you just learned. */
export const routes = pagesOf(
  {
    domain: 'learning/exercises',
    access: 'signed-in',
    store: ExercisesStore,
    views: COURSE_PROGRESS_VIEWS,
  },
  [
    {
      page: 'ask',
      name: 'exercise',
      title: 'Exercise',
      intro:
        'A few questions on the lesson. Wrong answers don’t count against you.',
      submit: 'Check my answers',
      done: 'Your answers are checked. The result is below.',
      steps: [
        {
          name: 'Questions',
          schema: {
            fields: [
              {
                name: 'comesFirstWhen',
                label: 'What comes first when you sell something?',
                type: 'choice',
                required: true,
                options: toOptions(['Pictures', 'A price', 'A description']),
              },
              {
                name: 'explainOwnWords',
                label: 'Explain in your own words why',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'detail',
      name: 'exercise-result',
      title: 'Exercise result',
    },
  ],
);
