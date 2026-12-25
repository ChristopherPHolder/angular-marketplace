import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ExamsStore } from '@marketplace/learning/exams/data-access';
import { COURSE_PROGRESS_VIEWS } from '@marketplace/entities/course-progress/ui';

/** Showing you know it. */
export const routes = pagesOf(
  {
    domain: 'learning/exams',
    access: 'signed-in',
    store: ExamsStore,
    views: COURSE_PROGRESS_VIEWS,
  },
  [
    {
      page: 'ask',
      name: 'exam',
      title: 'Exam',
      intro: 'Ten minutes, no second try today. Read each question first.',
      submit: 'Hand it in',
      done: 'It is handed in. You get the result in a moment.',
      steps: [
        {
          name: 'Honesty',
          schema: {
            fields: [
              {
                name: 'iAnswerOwn',
                label: 'I answer on my own',
                type: 'yes-no',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Part one',
          schema: {
            fields: [
              {
                name: 'longMayBuyer',
                label: 'How long may a buyer return something?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Seven days',
                  'Fourteen days',
                  'Thirty days',
                ]),
              },
              {
                name: 'whoPaysParcel',
                label: 'Who pays the parcel back?',
                type: 'choice',
                required: true,
                options: toOptions(['The seller', 'The buyer', 'It depends']),
              },
            ],
          },
        },
        {
          name: 'Part two',
          schema: {
            fields: [
              {
                name: 'whenParcelLost',
                label: 'What do you do when a parcel is lost?',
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
      name: 'exam-result',
      title: 'Exam result',
    },
  ],
);
