import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReviewIntegrityStore } from '@marketplace/trust-safety/review-integrity/data-access';
import { REVIEW_VIEWS } from '@marketplace/entities/review/ui';

/** Reviews that may not be honest. */
export const routes = pagesOf(
  {
    domain: 'trust-safety/review-integrity',
    access: 'permission',
    store: ReviewIntegrityStore,
    views: REVIEW_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'suspect-reviews',
      title: 'Suspect reviews',
      intro: 'Reviews flagged for bursts, rewards or odd authors.',
    },
    {
      page: 'detail',
      name: 'suspect-review',
      title: 'Suspect review',
    },
    {
      page: 'ask',
      name: 'remove-a-review',
      title: 'Remove a review',
      intro: 'Take down only what breaks the rules, not what hurts.',
      submit: 'Remove it',
      done: 'The review is hidden and its author is told.',
      steps: [
        {
          name: 'Review',
          schema: {
            fields: [
              {
                name: 'addressReview',
                label: 'Address of the review',
                type: 'link',
                required: true,
              },
              {
                name: 'ruleBroken',
                label: 'Rule broken',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Fake purchase',
                  'Paid for',
                  'Insulting',
                  'Off topic',
                ]),
              },
            ],
          },
        },
        {
          name: 'Note',
          schema: {
            fields: [
              {
                name: 'found',
                label: 'What you found',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'review-manipulation',
      title: 'Review manipulation',
      intro: 'Where ratings move faster than sales can explain.',
    },
    {
      page: 'ask',
      name: 'explain-a-removal',
      title: 'Explain a removal',
      intro: 'Say which rule applied and show the facts.',
      submit: 'Send the explanation',
      done: 'The author has the explanation and a way to object.',
      steps: [
        {
          name: 'To whom',
          schema: {
            fields: [
              {
                name: 'reviewReference',
                label: 'Review reference',
                type: 'text',
                required: true,
              },
              {
                name: 'authorEMail',
                label: 'Author e-mail',
                type: 'email',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Explanation',
          schema: {
            fields: [
              {
                name: 'plainWords',
                label: 'In plain words',
                type: 'long-text',
                required: true,
              },
              {
                name: 'offerEditRepost',
                label: 'Offer to edit and repost',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
