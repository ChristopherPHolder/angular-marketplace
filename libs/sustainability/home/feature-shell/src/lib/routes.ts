import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/sustainability/home/data-access';
import { GOAL_VIEWS } from '@marketplace/entities/goal/ui';

/** Work that shrinks the footprint, and whether it does. */
export const routes = pagesOf(
  {
    domain: 'sustainability/home',
    access: 'permission',
    store: HomeStore,
    views: GOAL_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'sustainability-initiatives',
      title: 'Sustainability initiatives',
      intro: 'Initiatives and their goals.',
    },
    {
      page: 'detail',
      name: 'initiative',
      title: 'Initiative',
    },
    {
      page: 'create',
      name: 'start-an-initiative',
      title: 'Start an initiative',
      intro: 'Name what you want to reduce, and by when.',
      submit: 'Start it',
      done: 'The initiative is on the list.',
    },
    {
      page: 'overview',
      name: 'footprint-overview',
      title: 'Footprint overview',
      intro: 'The footprint this year against the goal.',
      notes: [
        {
          heading: 'Measure first',
          text: 'Without a starting figure nobody can show a cut.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'report-progress',
      title: 'Report progress',
      intro: 'Say how far an initiative has come.',
      submit: 'Report',
      done: 'Your update is saved.',
      steps: [
        {
          name: 'Progress',
          schema: {
            fields: [
              {
                name: 'initiativeName',
                label: 'Initiative name',
                type: 'text',
                required: true,
              },
              {
                name: 'percentDone',
                label: 'Percent done',
                type: 'number',
                required: true,
                min: 0,
                max: 100,
              },
              {
                name: 'helpedHindered',
                label: 'What helped or hindered',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
