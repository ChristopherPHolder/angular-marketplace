import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { GradingStore } from '@marketplace/repairs/grading/data-access';
import { REPAIR_VIEWS } from '@marketplace/entities/repair/ui';

/** Saying how good a used thing is. */
export const routes = pagesOf(
  {
    domain: 'repairs/grading',
    access: 'permission',
    store: GradingStore,
    views: REPAIR_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'items-to-grade',
      title: 'Items to grade',
      intro: 'Repaired things that still need a grade.',
      always: { status: 'ready' },
    },
    {
      page: 'ask',
      name: 'grade-an-item',
      title: 'Grade an item',
      intro: 'Look over it, try it, and give it a grade.',
      submit: 'Save the grade',
      done: 'The grade is saved.',
      about: 'listing',
      steps: [
        {
          name: 'Look',
          schema: {
            fields: [
              {
                name: 'itemNumber',
                label: 'Item number',
                type: 'text',
                required: true,
              },
              {
                name: 'grade',
                label: 'Grade',
                type: 'choice',
                required: true,
                options: toOptions(['Like new', 'Very good', 'Good', 'Fair']),
              },
              {
                name: 'scratchesMarks',
                label: 'Scratches and marks',
                type: 'long-text',
              },
            ],
          },
        },
        {
          name: 'Test',
          schema: {
            fields: [
              { name: 'works', label: 'It works', type: 'yes-no' },
              {
                name: 'allPartsAre',
                label: 'All parts are there',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
