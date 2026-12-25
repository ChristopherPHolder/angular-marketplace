import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ListingScreeningStore } from '@marketplace/trust-safety/listing-screening/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** Listings stopped before buyers saw them. */
export const routes = pagesOf(
  {
    domain: 'trust-safety/listing-screening',
    access: 'permission',
    store: ListingScreeningStore,
    views: LISTING_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'screened-listings',
      title: 'Screened listings',
      intro: 'What the rules caught and what a person still checks.',
    },
    {
      page: 'detail',
      name: 'screening-hit',
      title: 'Screening hit',
    },
    {
      page: 'ask',
      name: 'write-a-screening-rule',
      title: 'Write a screening rule',
      intro: 'Describe what to catch and what to do with it.',
      submit: 'Save the rule',
      done: 'The rule is saved and runs on new listings.',
      about: 'listing',
      steps: [
        {
          name: 'Match',
          schema: {
            fields: [
              {
                name: 'ruleName',
                label: 'Rule name',
                type: 'text',
                required: true,
              },
              {
                name: 'wordsPatterns',
                label: 'Words or patterns',
                type: 'long-text',
                required: true,
              },
              {
                name: 'categoriesApplies',
                label: 'Categories it applies to',
                type: 'text',
              },
            ],
          },
        },
        {
          name: 'Action',
          schema: {
            fields: [
              {
                name: 'whenMatches',
                label: 'When it matches',
                type: 'choice',
                required: true,
                options: toOptions(['Hold for review', 'Reject', 'Only flag']),
              },
              {
                name: 'alsoCheckListings',
                label: 'Also check listings already live',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'screening-accuracy',
      title: 'Screening accuracy',
      intro:
        'How often the rules are right and where they annoy honest sellers.',
    },
    {
      page: 'ask',
      name: 'add-a-banned-term',
      title: 'Add a banned term',
      intro: 'Some words should never appear in a listing.',
      submit: 'Ban the term',
      done: 'The term is on the list.',
      about: 'listing',
      steps: [
        {
          name: 'Term',
          schema: {
            fields: [
              {
                name: 'wordPhrase',
                label: 'The word or phrase',
                type: 'text',
                required: true,
              },
              {
                name: 'whyBanned',
                label: 'Why it is banned',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Illegal goods',
                  'Dangerous product',
                  'Hate speech',
                  'Trademark misuse',
                ]),
              },
            ],
          },
        },
        {
          name: 'Reach',
          schema: {
            fields: [
              {
                name: 'languages',
                label: 'Languages',
                type: 'choices',
                required: true,
                options: toOptions(['German', 'English', 'French', 'Italian']),
              },
              {
                name: 'noteReviewers',
                label: 'Note for reviewers',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
