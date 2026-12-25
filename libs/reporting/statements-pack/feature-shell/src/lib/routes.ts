import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { StatementsPackStore } from '@marketplace/reporting/statements-pack/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Papers for the board. */
export const routes = pagesOf(
  {
    domain: 'reporting/statements-pack',
    access: 'permission',
    store: StatementsPackStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'board-packs',
      title: 'Board packs',
      intro: 'Packs in preparation and filed.',
    },
    {
      page: 'detail',
      name: 'board-pack',
      title: 'Board pack',
    },
    {
      page: 'ask',
      name: 'assemble-a-board-pack',
      title: 'Assemble a board pack',
      intro: 'Collect the figures and words for one meeting.',
      submit: 'Assemble it',
      done: 'The pack is being put together.',
      steps: [
        {
          name: 'Pack',
          schema: {
            fields: [
              { name: 'title', label: 'Title', type: 'text', required: true },
              {
                name: 'meetingDate',
                label: 'Meeting date',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Contents',
          schema: {
            fields: [
              {
                name: 'sections',
                label: 'Sections',
                type: 'choices',
                required: true,
                options: toOptions([
                  'Revenue',
                  'Costs',
                  'Growth',
                  'Risk',
                  'Outlook',
                ]),
              },
              {
                name: 'whoReviews',
                label: 'Who reviews it',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'pack-readiness',
      title: 'Pack readiness',
      intro: 'Which sections are missing or unchecked.',
    },
    {
      page: 'ask',
      name: 'add-commentary',
      title: 'Add commentary',
      intro: 'Numbers need a sentence about why.',
      submit: 'Add it',
      done: 'The commentary is in the pack.',
      steps: [
        {
          name: 'Commentary',
          schema: {
            fields: [
              {
                name: 'packTitle',
                label: 'Pack title',
                type: 'text',
                required: true,
              },
              {
                name: 'section',
                label: 'Section',
                type: 'text',
                required: true,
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
