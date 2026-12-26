import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { JourneysOnsiteStore } from '@marketplace/personalization/journeys-onsite/data-access';
import { CAMPAIGN_VIEWS } from '@marketplace/entities/campaign/ui';

/** Guided steps across several visits. */
export const routes = pagesOf(
  {
    domain: 'personalization/journeys-onsite',
    access: 'permission',
    store: JourneysOnsiteStore,
    views: CAMPAIGN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'onsite-journeys',
      title: 'Onsite journeys',
      intro: 'Journeys running and planned.',
    },
    {
      page: 'detail',
      name: 'onsite-journey',
      title: 'Onsite journey',
    },
    {
      page: 'ask',
      name: 'design-a-journey',
      title: 'Design a journey',
      intro: 'Plan what a visitor meets, step by step.',
      submit: 'Save the journey',
      done: 'The journey is saved as a draft.',
      steps: [
        {
          name: 'Journey',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'goal',
                label: 'Goal',
                type: 'choice',
                required: true,
                options: toOptions([
                  'First purchase',
                  'Come back',
                  'Finish checkout',
                ]),
              },
            ],
          },
        },
        {
          name: 'Steps',
          schema: {
            fields: [
              {
                name: 'stepsOrder',
                label: 'Steps in order',
                type: 'long-text',
                required: true,
              },
              {
                name: 'audience',
                label: 'Audience',
                type: 'choice',
                options: toOptions(['New visitors', 'Returning', 'Lapsed']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'journey-completion',
      title: 'Journey completion',
      intro: 'Where people leave a journey.',
    },
    {
      page: 'ask',
      name: 'add-a-journey-step',
      title: 'Add a journey step',
      intro: 'One nudge at the right moment.',
      submit: 'Add the step',
      done: 'The step is part of the journey.',
      steps: [
        {
          name: 'Step',
          schema: {
            fields: [
              {
                name: 'journeyName',
                label: 'Journey name',
                type: 'text',
                required: true,
              },
              {
                name: 'shownAs',
                label: 'Shown as',
                type: 'choice',
                required: true,
                options: toOptions(['Banner', 'Hint', 'Offer', 'Message']),
              },
              {
                name: 'afterManyDays',
                label: 'After how many days',
                type: 'number',
                min: 0,
                max: 90,
              },
              {
                name: 'text',
                label: 'Text',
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
