import { SELLER_VIEWS } from '@marketplace/entities/seller/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AcademyStore } from '@marketplace/seller-success/academy/data-access';
import { COURSE_VIEWS } from '@marketplace/entities/course/ui';

/** Learning to sell better. */
export const routes = pagesOf(
  {
    domain: 'seller-success/academy',
    access: 'signed-in',
    store: AcademyStore,
    views: COURSE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'seller-lessons',
      title: 'Seller lessons',
      intro: 'Lessons from short tips to full courses.',
    },
    {
      page: 'detail',
      name: 'seller-lesson',
      title: 'Seller lesson',
    },
    {
      page: 'ask',
      name: 'book-a-coaching-call',
      title: 'Book a coaching call',
      intro: 'Talk with somebody who has sold a lot.',
      submit: 'Book the call',
      done: 'Booked. We send the link.',
      steps: [
        {
          name: 'Call',
          schema: {
            fields: [
              { name: 'topic', label: 'Topic', type: 'text', required: true },
              { name: 'day', label: 'Day', type: 'date', required: true },
              { name: 'time', label: 'Time', type: 'time', required: true },
              {
                name: 'wantSolve',
                label: 'What do you want to solve?',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'learning-progress',
      title: 'Learning progress',
      intro: 'Lessons you finished and those left.',
      views: SELLER_VIEWS,
      all: 'sellers',
      notes: [
        {
          heading: 'Ten minutes',
          text: 'A short lesson a week is enough to keep improving.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'rate-a-lesson',
      title: 'Rate a lesson',
      intro: 'Say whether a lesson helped.',
      submit: 'Send rating',
      done: 'Thank you for the rating.',
      steps: [
        {
          name: 'Rating',
          schema: {
            fields: [
              { name: 'lesson', label: 'Lesson', type: 'text', required: true },
              {
                name: 'stars',
                label: 'Stars',
                type: 'number',
                required: true,
                min: 1,
                max: 5,
              },
              {
                name: 'wasMissing',
                label: 'What was missing?',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
