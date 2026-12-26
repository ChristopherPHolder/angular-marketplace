import { pagesOf } from '@marketplace/core/kinds/feature';
import { CustomerRatingsStore } from '@marketplace/field-service/customer-ratings/data-access';
import { REVIEW_VIEWS } from '@marketplace/entities/review/ui';

/** What customers thought of the visit. */
export const routes = pagesOf(
  {
    domain: 'field-service/customer-ratings',
    access: 'signed-in',
    store: CustomerRatingsStore,
    views: REVIEW_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'visit-ratings',
      title: 'Visit ratings',
      intro: 'Ratings of visits.',
    },
    {
      page: 'detail',
      name: 'visit-rating',
      title: 'Visit rating',
    },
    {
      page: 'ask',
      name: 'rate-a-visit',
      title: 'Rate a visit',
      intro: 'Say how the technician did.',
      submit: 'Send your rating',
      done: 'Thank you for telling us.',
      steps: [
        {
          name: 'Rating',
          schema: {
            fields: [
              {
                name: 'visitMean',
                label: 'Visit you mean',
                type: 'text',
                required: true,
              },
              {
                name: 'stars',
                label: 'Stars',
                type: 'number',
                required: true,
                min: 1,
                max: 5,
              },
              {
                name: 'wentWellBadly',
                label: 'What went well or badly',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'rating-trends',
      title: 'Rating trends',
      intro: 'Whether visits are getting better.',
      notes: [
        {
          heading: 'Praise travels',
          text: 'Pass good words to the technician by name.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'answer-a-rating',
      title: 'Answer a rating',
      intro: 'Reply calmly, and offer a way to put it right.',
      submit: 'Post the answer',
      done: 'Your answer is sent for publishing.',
      steps: [
        {
          name: 'Reply',
          schema: {
            fields: [
              {
                name: 'ratingTitle',
                label: 'Rating title',
                type: 'text',
                required: true,
              },
              {
                name: 'reply',
                label: 'Your reply',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
