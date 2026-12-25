import { toOptions } from '@marketplace/core/forms/util';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { InspectionStore } from '@marketplace/returns-center/inspection/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Looking at what came back and judging it. */
export const routes = pagesOf(
  {
    domain: 'returns-center/inspection',
    access: 'permission',
    store: InspectionStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'inspection-queue',
      title: 'Inspection queue',
      intro: 'Items waiting to be checked.',
    },
    {
      page: 'detail',
      name: 'inspection-result',
      title: 'Inspection result',
    },
    {
      page: 'ask',
      name: 'grade-a-returned-item',
      title: 'Grade a returned item',
      intro: 'Look, test, decide.',
      submit: 'Save the grade',
      done: 'The item moves on according to its grade.',
      steps: [
        {
          name: 'Item',
          schema: {
            fields: [
              {
                name: 'returnNumber',
                label: 'Return number',
                type: 'text',
                required: true,
              },
              {
                name: 'grade',
                label: 'Grade',
                type: 'choice',
                required: true,
                options: toOptions(['Like new', 'Good', 'Used', 'Defective']),
              },
            ],
          },
        },
        {
          name: 'Findings',
          schema: {
            fields: [
              {
                name: 'packagingComplete',
                label: 'Packaging complete',
                type: 'yes-no',
              },
              {
                name: 'allPartsPresent',
                label: 'All parts present',
                type: 'yes-no',
              },
              { name: 'noticed', label: 'What you noticed', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'grade-mix',
      title: 'Grade mix',
      intro: 'How returned goods split across grades.',
      views: ITEM_VIEWS,
      all: 'items',
    },
    {
      page: 'settings',
      name: 'set-grading-criteria',
      title: 'Set grading criteria',
      intro: 'Make two inspectors reach the same grade.',
      submit: 'Save',
      done: 'Inspectors see the new criteria.',
      steps: [
        {
          name: 'Criteria',
          schema: {
            fields: [
              {
                name: 'likeNewMeans',
                label: 'Like new means',
                type: 'long-text',
                required: true,
              },
              {
                name: 'goodMeans',
                label: 'Good means',
                type: 'long-text',
                required: true,
              },
              {
                name: 'usedMeans',
                label: 'Used means',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Photos',
          schema: {
            fields: [
              {
                name: 'photoNeededBelow',
                label: 'Photo needed below grade good',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
