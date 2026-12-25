import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SiteSurveysStore } from '@marketplace/field-service/site-surveys/data-access';
import { FORM_VIEWS } from '@marketplace/entities/form/ui';

/** Looking at a place before the work. */
export const routes = pagesOf(
  {
    domain: 'field-service/site-surveys',
    access: 'signed-in',
    store: SiteSurveysStore,
    views: FORM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'site-surveys',
      title: 'Site surveys',
      intro: 'Surveys and their answers.',
    },
    {
      page: 'detail',
      name: 'site-survey',
      title: 'Site survey',
    },
    {
      page: 'ask',
      name: 'fill-in-a-site-survey',
      title: 'Fill in a site survey',
      intro: 'Note what the installer will need to know.',
      submit: 'Save the survey',
      done: 'The survey is saved.',
      steps: [
        {
          name: 'Place',
          schema: {
            fields: [
              {
                name: 'siteAddress',
                label: 'Site address',
                type: 'text',
                required: true,
              },
              {
                name: 'floor',
                label: 'Floor',
                type: 'number',
                min: -3,
                max: 80,
              },
              {
                name: 'liftAvailable',
                label: 'Lift available',
                type: 'yes-no',
              },
            ],
          },
        },
        {
          name: 'Findings',
          schema: {
            fields: [
              {
                name: 'powerSupply',
                label: 'Power supply',
                type: 'choice',
                required: true,
                options: toOptions(['Adequate', 'Needs upgrade', 'Unknown']),
              },
              { name: 'obstacles', label: 'Obstacles', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'survey-outcomes',
      title: 'Survey outcomes',
      intro: 'How many surveys lead to jobs.',
      notes: [
        {
          heading: 'Measure twice',
          text: 'A wrong wall length costs a second visit.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'attach-site-photos',
      title: 'Attach site photos',
      intro: 'Pictures tell the installer what words cannot.',
      submit: 'Attach them',
      done: 'The photos are with the survey.',
      steps: [
        {
          name: 'Photos',
          schema: {
            fields: [
              {
                name: 'surveyReference',
                label: 'Survey reference',
                type: 'text',
                required: true,
              },
              {
                name: 'linkPictures',
                label: 'Link to the pictures',
                type: 'link',
                required: true,
              },
              { name: 'theyShow', label: 'What they show', type: 'text' },
            ],
          },
        },
      ],
    },
  ],
);
